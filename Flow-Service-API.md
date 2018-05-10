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

Please see the [Flow Services](flow-services) page for an overview of how the flows work and what it means for a flow application.

## Implementation

Based on the overview above, you have hopefully decided by now what stages you want your flow app to be called in. The next step is to implement the appropriate service(s) for those stages and expose them so that FPS can find them during application scanning.

### Adding the info provider

In order for other applications to know what your application supports and not, you need to implement a content provider that returns relevant information about your application.

This is done by extending `BaseFlowServiceInfoProvider` as per below.

```java

public class FlowServiceInfoProvider extends BaseFlowServiceInfoProvider {

    @Override
    protected FlowServiceInfo getFlowServiceInfo() {
        return new FlowServiceInfoBuilder()
                .withVendor("AEVI")
                .withDisplayName("Flow Service Sample")
                .withStages(PRE_FLOW.name(), PRE_TRANSACTION.name(), POST_FLOW.name())
                .withCapabilities("sample")
                .withCanAdjustAmounts(true)
                .withCanPayAmounts(true, PaymentMethods.LOYALTY_POINTS, PaymentMethods.GIFT_CARD, PaymentMethods.CASH)
                .withSupportedTransactionTypes(TransactionTypes.SALE)
                .withSupportedRequestTypes(FinancialRequestTypes.PAYMENT, GenericRequestService.SHOW_LOYALTY_POINTS_REQUEST)
                .build(getContext());
    }
}

```

This then needs to be exposed in the application manifest.

```xml
        <provider
            android:name=".FlowServiceInfoProvider"
            android:authorities="<your_custom_authority>"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.pos.flow.action.FlowServiceInfoProvider"/>
            </intent-filter>
        </provider>
```

### Adding the services

There are five different base services that can be subclassed for the different stages of the payment flows.
* BasePreFlowService - For the pre-flow stage
* BaseSplitService - For the split stage
* BasePrePaymentService - For pre-transaction and post-card-reading stages
* BasePostPaymentService - For the post-transaction stage
* BasePostFlowService - For the post-flow stage

These services all deal with different input request but are all required to respond with a `FlowResponse`, which provides the necessary controls to augment the transaction as suitable for any stage.

Here is an example of an implementation of a split service. Please see the `Flow Service Sample` for a complete example of all services.

```java
public class SplitService extends BaseSplitService {

    @Override
    protected void processRequest(String clientMessageId, SplitRequest splitRequest) {
        launchActivity(SplitActivity.class, clientMessageId, splitRequest);
    }

    @Override
    protected void finish(String clientMessageId) {
        finishLaunchedActivity(clientMessageId);
        finishWithNoResponse(clientMessageId);
    }
}
```

You might wonder what `launchActivity()` is. This is a convenience mechanism provided by POS Flow via RxMessenger (see [here](api-utilities)) that makes it easy to start an activity to handle a request and to pass back the response.

This is then exposed in the manifest as follows

```xml
        <service
            android:name=".service.SplitService"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.pos.flow.action.SPLIT_SERVICE"/>
            </intent-filter>
        </service>
```

Depending on what service you are exposing, you will need to add the appropriate intent filter in the manifest.

| Service | Intent Action |
| ------- | ------------- |
| PreFlow | com.aevi.sdk.pos.flow.action.PRE_FLOW_SERVICE |
| Split | com.aevi.sdk.pos.flow.action.SPLIT_SERVICE |
| PrePayment | com.aevi.sdk.pos.flow.action.PRE_PAYMENT_SERVICE |
| PostPayment | com.aevi.sdk.pos.flow.action.POST_PAYMENT_SERVICE |
| PostFlow | com.aevi.sdk.pos.flow.action.POST_FLOW_SERVICE |

#### Pre Payment
The pre payment service is unique in that it maps to two stages - pre-transaction and post-card-reading.

This is due to the fact that these two stages deal with the exact same input and output models, and in many cases, identical data.

The payment card reading step is optional for payment apps to support, meaning there is no guarantee that card data will be available in post-card-reading.

However, most applications that want to get called pre payment would fit into the post-card-reading stage rather than pre-transaction, as at that stage all the information is available to the application to identify customer, etc.

The main use case for pre-transaction will be applications that perform changes that impact the payment card reading in some way. For EMV transactions, this can be currency, amount, etc.

The way a pre-payment service can define what stage(s) it wants to be called for is via meta-data as below.

```xml
            <meta-data
                android:name="pre-transaction"
                android:value="false"/>
            <meta-data
                android:name="post-card-reading"
                android:value="true"/>
```

At least one of these have to be set to true for the service to be valid. Both can be set to true, in which case your application will get called for both stages. This is rarely useful and most likely not what you want.

### Bespoke request handling

In addition to being called as part of a payment flow, your application can also handle any form of bespoke/custom/generic request that applications can initiate via the client APIs.

The possibilities are endless here. There is one example in the samples where the initiation sample calls into the flow service sample to show loyalty point balance.

These kind of requests do not have any flow associated with them - it is a simple request/response mechanism from one app to another (via FPS).

Below is the example from the samples

```java
public class GenericRequestService extends BaseRequestService {

    public static final String SHOW_LOYALTY_POINTS_REQUEST = "showLoyaltyPointsBalance";

    @Override
    protected void processRequest(String clientMessageId, Request request) {
        if (request.getRequestType().equals(SHOW_LOYALTY_POINTS_REQUEST)) {
            launchActivity(LoyaltyBalanceActivity.class, clientMessageId, request);
        } else {
            finishWithResponse(clientMessageId, new Response(request, false, "Unsupported request type"));
        }
    }

    @Override
    protected void finish(String clientMessageId) {

    }
}
```

Which then is defined in the manifest as

```xml
        <service
            android:name=".service.GenericRequestService"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.pos.flow.action.PROCESS_REQUEST"/>
            </intent-filter>
        </service>
```

Note that the only way FPS can map a specific request type to your service is for your `FlowServiceInfoProvider` to pass back the relevant request types via the `withSupportedRequestTypes()` call.

## Response

After your application has finished processing, you must pass back a response via your flow service (unless you are called in background only). Note that even if you do not with to augment the transaction, you still _must_ call the relevant method below to progress the flow.

All the flow services provides three methods that allows you to easily respond back,
- `finishWithNoResponse()` - Used when you do not want to augment any data
- `finishWithResponse(FlowResponse response)` - Used when you want to augment the payment data

The `FlowResponse` allows you to augment the transaction in a few ways;
- Update the request amounts and add/override additional data
- Mark some amount as paid via some non-payment card method, such as loyalty points
- Enable or disable split
- Cancel the transaction
- Adding transaction references

It should be noted that the crucial difference between updating the amounts and marking some amount as paid is that the former simply shifts the remaining balance forward for future transactions (remaining amount does not change), whereas the latter reduces the remaining amounts to charge.
These two _can_ both be set and would need to be in cases such as a split transaction paid by cash for instance.

#### Update request amount/options
> Example of how the amounts can be augmented

At any stage before the payment processing, the request amounts and options can be augmented. Some typical use cases for this would be;
- Split bill / transaction - Sets the amount to reflect the current split txn amount
- Charity, surcharge, etc - Adds some extra amount on top of the purchase

The `AmountsModifier` helper class should be used to ensure modifications are done correctly.

```java
AmountsModifier amountsModifier = new AmountsModifier(request.getAmounts());
amountsModifier.updateBaseAmount(1000);
amountsModifier.setAdditionalAmount("tip", 500);
flowResponse.updateRequestAmounts(amountsModifier.build());
```

Note that this should *NOT* be used for any scenarios to _pay_ off the whole or portions of the amount. This simply shifts the balance forward to future transactions. See the next section for paying amounts.

#### Set amounts as paid

During pre-transaction and post-card-reading stages, a flow app can accept payment for all or parts of the amounts via non-payment card means.

The most common use case for this is loyalty points or rewards, where a customer can choose to "pay" a portion or all of the debt with their points/rewards. In this case, the flow app needs to notify the system that this has happened and the customer should not be charged for that portion.

> Setting amounts paid

```java
Amounts paid = new Amounts(1000, "GBP");
flowResponse.setAmountsPaid(paid, "loyaltyPoints");
```

As noted before, this can be combined with updating the request amounts for cases such as split txn paid by cash.

#### Enable/disable split
This is only relevant in the pre-flow stage where a flow application can choose to enable split where it wasn't enabled by the source application, or override the request and disable split.

#### Cancel transaction
In order to provide merchants with better control in the flow, some stages allow for apps to cancelling the overall transaction.

This is limited to the Pre-flow and Split stages only. Setting the cancellation flag will be ignored for all other stages.

If the transaction is cancelled, the response outcome will be *FAILED* for cases where no money has been charged, or *PARTIALLY_FULFILLED* for when part of the amount has been charged.

#### Sending response
> The response can be sent from any activity that was started via `launchActivity()` as follows,

```java
ObservableActivityHelper<FlowResponse> helper = ObservableActivityHelper.getInstance(this, getIntent());
FlowResponse response = new FlowResponse();
// Set some stuff in the response
helper.publishResponse(response);
finish();
```

