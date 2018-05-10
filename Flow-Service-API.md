The *Flow Service API* allows third party applications to be called throughout different points in the point of sale journey where they can provide value added services.

Examples of such services are split bill, loyalty, charity donations and currency conversion.

Applications providing this are commonly referred to as _VAAs_, but in the context of this API they are referred to as _flow applications_ to distinguish them from _POS applications_.

In order to develop a flow app, it is important to understand the various steps a payment goes through from initiation to completion and what data is passed between them at the various stages.

This guide will, together with JavaDocs and sample apps, provide you with a complete overview of this.

## JavaDocs

Please see [Javadocs](https://s3-eu-west-1.amazonaws.com/pos-flow-docs/javadocs/latest/flow-service-api/index.html)

## Samples

Please see the `Flow Service Sample` for extensive examples of how to use this API.

## Overview

Below is a diagram of the default sale flow.

![default sale flow](https://github.com/Aevi-UK/pos-flow-sdk/wiki/images/sale-flow.png "Sale flow")

As a developer, you can provide flow service applications that target one or more stage(s) of the flow. The FPS will ensure that (if added to the flow configuration) your application is called at the correct stage and you are passed all the request details gathered for the transaction so far. Typically the flow will also ensure the request is fulfilled by the payment application that typically reads payment cards and processes the payments. Your application can be defined to be called at multiple stages of the flow. An example could be a loyalty points app, where you may want to offer a customer the option to use their points for a purchase before payment processing, and you may want to reward the customer with points after a successful purchase.

# Configuration

The applications that are called at the different stages of the payment flow is determined by a _flow configuration_. This is essentially just a list of the various apps mapped against
certain stages. This list can be created by an acquirer, merchant or similar person or entity.

# Default sale flow stages

### Pre-flow

This stage is executed immediately after the source request has been received and processed. It is executed only once per _payment_, before any actual transactions take place.

Only the source `Payment` is available at this time.

_Note: Only one pre-flow application is supported at this time._

### Split

If a split application is installed and the request has enabled split, the split stage will be executed where a split application can split the requested amount into one or more individual transactions. The most common use case of this is to allow a group of customers to split the bill, either based on amount or via basket items.

Note that this is just a variant of pre-transaction with some additional requirements and constraints as detailed below.

There are two important requirements that all split apps have to fulfil to be accepted;

1. Split apps must allow the merchant to cancel the transaction via its UI. This is done via calling `FlowResponse.setCancelTransaction(true)`. Split apps are the only apps allowed to do this.
2. Split apps must display information of the previous split transaction (if any) outcome including any decline reason. This is to help merchants identify what happened to the last transaction, this is particularly important for declined transactions.

Split apps have a much longer timeout than other flow apps to allow for split selection/configuration, etc.

### Pre-transaction

This stage allows an application to modify request data before any payment card is read.

A `TransactionRequest` is now available for reading.

### Payment card reading

This is an optional stage that a payment service may or may not support (a payment service may not even support payment cards at all).

If it is supported and the card reading is successful, a `CardResponse` will be sent back with associated card data.

### Post-card-reading

This stage is executed after the optional payment card reading step, meaning there may or may not be valid card data available.

Applications need to investigate the `CardResponse` object to check whether card data is available or not, and if so, what card data has been set.

### Payment processing

At this stage, the payment service will process the payment based on the data provided (which may or may not have been augmented in previous stages).

At the end of this stage, a `TransactionResponse` will be sent back.

### Post-transaction

At this point, the `TransactionResponse` containing the outcome will be available. This can be used to determine if the transaction succeeded or failed and how much money was charged, etc.

### Post-flow

This stage is executed after all transactions are completed and a final `Response` object has been created.

_Note: Only one post-flow application is supported at this stage._

# Asynchronous apps

All flow apps can be executed asynchronously in a fire-and-forget fashion where the system does not wait for any response. This is mainly useful for the post-transaction and post-flow stages where there may be apps that are interested in the outcome of things (such as analytics), but do not want to provide any input back and delay the processing completion.

Whether or not an app is called in this manner is determined by the flow app configuration. The application will be notified via the `FlowRequest.isBackgroundProcessingOnly()` flag. If this flag is set, the app _must not_ start any activity but handle the request in the service.

# Technical details

## Entry point

> Your implementation will look something like this

```java
public class YourFlowService extends BaseFlowService {

    @Override
    protected void process(FlowRequest flowRequest) {
        // Handle flowRequest
    }
}

```

> Your manifest needs to contain something like this

```xml

        <service
            android:name=".YourFlowService"
            android:exported="true"
            android:permission="com.aevi.permission.PAYMENT_CONTROL_SERVICE">
            <intent-filter>
                <action android:name="com.aevi.payment.<TBD>"/>
            </intent-filter>
        </service>

```

Your application is required to extend BaseFlowService and expose this service in the AndroidManifest with the correct intent filter.

There are various helper classes and methods that can be used to launch an activity from the service and then return the response back. You simply call `launchActivity(Class<Activity< activity, FlowRequest request)` from your service which will
1. Call your activity with the flow request passed in
2. Allow you to send the response back directly from the activity without any additional service code (see response section further down)

## Data models

There is a single input model, `FlowRequest`, that is populated and provided to a flow application regardless of what stage we are in.
As per above, this gets passed into the `process()` method in your flow service.

### Payment stage
> To check what stage the payment is in,

```java
PaymentStage stage = flowRequest.getPaymentStage();
switch (stage) {
    case PRE_FLOW:
        break;
    case SPLIT:
        break;
    case PRE_TRANSACTION:
        break;
    case POST_CARD_READING:
        break;
    case POST_TRANSACTION:
        break;
    case POST_FLOW:
        break;
 }
}
```

Your application can target one or more of the payment stages with a single flow service. In order to check what stage the payment is in, your application can use call `FlowRequest.getPaymentStage()`

What stage the payment is in goes hand in hand with what data is available in the request, which is detailed below.

### Device audience
> To check the audience of the device,

```java
DeviceAudience audience = flowRequest.getDeviceAudience();
if (audience == MERCHANT) {
    // Interacting with the merchant
} else if (audience == CUSTOMER) {
    // Interacting with the customer
}
```


The Aevi Payment solution supports multi-device setups, where applications can be executed on merchant or customer facing devices.

This means you can tweak or customise your application to make the most sense for the audience using your app. It is also vital information for when your application supports being run on both types of devices simultaneously.


### Payment data
There are three main methods in the `FlowRequest` that you will use to fetch relevant data;

- `getSourceRequest()` - This is the request created by the developer application calling the Payment API
- `getTransactions()` - This is a list of transaction request/response pairs of completed and active transactions
- `getFinalResponse()` - This is the response generated that will be provided back to the original application

In addition, there are a few convenience methods to make your life easier;

- `getActiveTransaction()` - This returns the current, active transaction (if any). It is guaranteed to have a `TransactionRequest` set.
- `getRemainingBaseAmount()` - This returns the remaining base amount to be charged (useful for split apps and similar apps)

You will always have access to read all the data that is available at any given point, but what data can be changed and augmented by your flow application is restricted via permissions and configurations.

### Response
After your application has finished processing, you must pass back a response via your flow service.

The `FlowResponse` allows you to augment the transaction in a few ways;
- Update the request amounts and add/override options
- Mark some amount as paid via some non-payment card method, such as loyalty points
- Enable or disable split
- Cancel the transaction

It should be noted that the crucial difference between updating the amounts and marking some amount as paid is that the former simply shifts the remaining balance forward for future transactions (remaining amount does not change), whereas the latter reduces the remaining amounts to charge.
These two _can_ both be set and would need to be in cases such as a split transaction paid by cash for instance.

#### Update request amount/options
> Example of how the amounts can be augmented

```java
FlowAmounts flowAmounts = new FlowAmountsBuilder()
                .updateBaseAmount(currentAmount - 1000)
                .setTipAmount(2000)
                .changeCurrency("EUR")
                .buildAmounts();
flowResponse.updateRequestAmounts(flowAmounts);
```

At any stage before the payment processing, the request amounts and options can be augmented. Some typical use cases for this would be;
- Split bill / transaction - Sets the amount to reflect the current split txn amount
- Charity, surcharge, etc - Adds some extra amount on top of the purchase

The `FlowAmountsBuilder` class can be used to augment the amounts in various ways. See example on the right and Javadocs for more details.

Note that this should *NOT* be used for cases like loyalty points/rewards as that will reduce the balance - see next section for that.

#### Mark amount as paid
> Setting amounts paid

```java
Amounts paid = new Amounts(1000, "GBP");
flowResponse.setAmountsPaid(paid, "loyalty_points");
```

During pre-transaction and post-card-reading stages, a flow app can accept payment for all or parts of the amounts via non-payment card means.

The most common use case for this is loyalty points or rewards, where a customer can choose to "pay" a portion or all of the debt with their points/rewards. In this case, the flow app needs to notify the system that this has happened and the customer should not be charged for that portion.

As noted in the above section, this can be combined with updating the request amounts for cases such as split txn paid by cash.

#### Enable/disable split
This is only relevant in the pre-flow stage where a flow application can choose to enable split where it wasn't enabled by the source application, or override the request and disable split.

#### Cancel transaction
In order to provide merchants with better control in the flow, some stages allow for apps to cancelling the overall transaction.

This is limited to the Pre-flow and Split stages only. Setting the cancellation flag will be ignored for all other stages.

If the transaction is cancelled, the response outcome will be *FAILED* for cases where no money has been charged, or *PARTIALLY_FULFILLED* for when part of the amount has been charged.

#### Sending response
> The response can be sent from the activity as follows,

```java
ObservableActivityHelper<FlowResponse> helper = ObservableActivityHelper.getInstance(this, getIntent());
FlowResponse response = new FlowResponse();

// Set some stuff in the response optional
helper.publishResponse(response);
finish();

```

The `BaseFlowService` provides three methods that allows you to easily respond back,
- `finishWithNoResponse()` - Only relevant for asynchronous post-flow scenarios - see details below TODO
- `finishWithNoAugmentation()` - Can be used when you don't want or need to augment any payment data
- `finishWithAugmentedData(FlowResponse response)` - Used when you want to augment the payment data

Note that in the likely case that you are using an activity to interact with the merchant and/or customer, you can use this approach to pass back the response straight from the activity.

## Timeouts

The default timeout for general flow apps are 60 seconds on the merchant device and 120 seconds on a customer facing device.

The default timeout for split apps are 1200 seconds on both merchant and customer facing devices.

Note that the merchant can configure these values to be set in the range of 10 seconds - 600 seconds.

## Permissions
TBD

## Flow stage data availability
The table below outlines what data is available for each stage.


|                       | sourceRequest | transaction  | cardResponse       | transactionResponse | finalResponse |
| --------------------- | ------------- | ------------------- | ------------       | ------------------- | ------------- |
| **Pre-flow**          |        Yes    |      No             |     No             |             No      |  No           |
| **Split**             |        Yes    |      Yes            |     No             |             No      |  No           |
| **Pre-transaction**   |        Yes    |      Yes            |     No             |             No      |  No           |
| **Post-card-reading** |        Yes    |      Yes            |     Yes            |             No      |  No           |
| **Post-transaction**  |        Yes    |      Yes            |     Yes            |             Yes     |  No           |
| **Post-flow**         |        Yes    | Yes (No active txn) | Yes (no active txn)| Yes (no active txn) |  Yes          |


## Flow stage augmentation rules
The table below outlines what can be modified in each stage.

|                       | Update amount/currency             | Pay amounts + references  | Add/update Options| Enable/disable split | Cancelling    | Response references |
| --------------------- | ---------------------------------- | ------------------------- | ----------------- | -------------------- | ------------- | ------------------- |
| **Pre-flow**          |        Yes (Request)               |      No                   |     Yes           |             Yes      |  Yes          | No                  |
| **Split**             |        Yes (TransactionRequest)    |      Yes                  |     Yes           |             No       |  Yes          | No                  |
| **Pre-transaction**   |        Yes (TransactionRequest)    |      Yes                  |     Yes           |             No       |  No           | No                  |
| **Post-card-reading** |        Yes (TransactionRequest)    |      Yes                  |     Yes           |             No       |  No           | No                  |
| **Post-transaction**  |        No                          |      No                   |     No            |             No       |  No           | Yes                 |
| **Post-flow**         |        No                          |      No                   |     No            |             No       |  No           | No                  |

