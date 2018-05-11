This page outlines the details around the flows, their stages and what it means for flow services.

A _flow_ is simply a configuration that defines one to many _stages_ and for each stage, defines what applications can be called and what data should be passed to and from them.

The most important flow is the _sale_ flow, which is used for all standard transactions where a customer is charged for some goods or services.

**TODO fair bit of overlap between here and overview!!!**

Below is a diagram illustrating the sale flow.

![default sale flow](https://github.com/Aevi-UK/pos-flow-sdk/wiki/images/sale-flow.png "Sale flow")

As a developer, you can provide flow service applications that target one or more stage(s) of the flow. The FPS will ensure that (if added to the flow configuration) your application is called at the correct stage and you are passed all the request details gathered for the transaction so far. Typically the flow will also ensure the request is fulfilled by the payment application that typically reads payment cards and processes the payments. Your application can be defined to be called at multiple stages of the flow. An example could be a loyalty points app, where you may want to offer a customer the option to use their points for a purchase before payment processing, and you may want to reward the customer with points after a successful purchase.

# Configuration

The applications that are called at the different stages of the payment flow is determined by a _flow configuration_. This is essentially just a list of the various apps mapped against
certain stages. This list can be created by an acquirer, merchant or similar person or entity.

# Default sale flow stages

### Pre-flow

This stage is executed immediately after the source request has been received and processed. It is executed only once per _payment_, before any actual transactions take place.

The input request to pre-flow is a `Payment` model as built by the POS app.

_Note: Only one pre-flow application is supported at this time._

### Split

If a split application is installed and the request has enabled split, the split stage will be executed where a split application can split the requested amount into one or more individual transactions. The most common use case of this is to allow a group of customers to split the bill, either based on amount or via basket items.

There are two important requirements that all split apps have to fulfil to be accepted;

1. Split apps must allow the merchant to cancel the transaction via its UI. This is done via calling `FlowResponse.setCancelTransaction(true)`. Split apps are the only apps allowed to do this.
2. Split apps must display information of the previous split transaction (if any) outcome including any decline reason. This is to help merchants identify what happened to the last transaction, this is particularly important for declined transactions.

Split apps have a much longer timeout than other flow apps to allow for split selection/configuration, etc.

The input request to the split stage is `SplitRequest`.

### Pre-transaction

This stage allows an application to modify request data _before_ any payment card is read.

In most cases, post-card-reading will be more useful for applications to be called in. The exception would be for applications that provide input to the actual payment card reading.

The input model here is `TransactionRequest`.

### Payment card reading

This is an optional stage that a payment service may or may not support (a payment service may not even support reading payment cards at all).

If it is supported and the card reading is successful, card data will be available for the remaining stages.

### Post-card-reading

This stage is executed after the optional payment card reading step, meaning there may or may not be valid card data available.

The input model here is `TransactionRequest`. If card data was passed from the payment app in the previous step, this will be available via the `getCard()` method. Be aware that this may be null - so do guard it with a null check.

### Payment processing

At this stage, the payment service will process the payment based on the data provided (which may or may not have been augmented in previous stages).

At the end of this stage, a `TransactionResponse` will be sent back dictating the outcome of the transaction.

### Post-transaction

A `TransactionSummary` model will be passed to applications in this stage, which contains a breakdown of the input transaction data and a list of transaction responses for that transaction. It will also contain the card data if any was set by the payment application at either payment app stage.

Note that the only thing an application can augment at this point is adding transaction references.

### Post-flow

This stage is executed after all transactions are completed and a final `PaymentResponse` object has been created which is available for applications here to read.

At this stage, no response is required or possible as nothing can be changed at this point.

_Note: Only one post-flow application is supported at this stage._

# Asynchronous request handling

A flow application can be executed asynchronously in a fire-and-forget fashion where the system does not wait for any response. This is mainly useful for the post-transaction and post-flow stages where there may be apps that are interested in the outcome of things (such as for analytics), but do not want to provide any input back and delay the processing completion.

Whether or not an app is called in this manner is determined by the flow service info, set via the `withBackgroundOnly(true)` method.

Be aware that responses from apps that are executed in background is _ignored_.

# Technical details



## Timeouts

The default timeout for general flow apps are 60 seconds on the merchant device and 120 seconds on a customer facing device.

The default timeout for split apps are 1200 seconds on both merchant and customer facing devices.

Note that the merchant can configure these values to be set in the range of 10 seconds - 600 seconds.

## Flow stage augmentation rules
The table below outlines what can be modified in each stage.

|                       | Update amount/currency             | Pay amounts + references  | Add/update Options| Enable/disable split | Cancelling    | Response references |
| --------------------- | ---------------------------------- | ------------------------- | ----------------- | -------------------- | ------------- | ------------------- |
| **Pre-flow**          |        Yes              |      No                   |     Yes           |             Yes      |  Yes          | No                  |
| **Split**             |        Yes    |      Yes                  |     Yes           |             No       |  Yes          | No                  |
| **Pre-transaction**   |        Yes  |      Yes                  |     Yes           |             No       |  No           | No                  |
| **Post-card-reading** |        Yes    |      Yes                  |     Yes           |             No       |  No           | No                  |
| **Post-transaction**  |        No                          |      No                   |     No            |             No       |  No           | Yes                 |
| **Post-flow**         |        No                          |      No                   |     No            |             No       |  No           | No                  |

