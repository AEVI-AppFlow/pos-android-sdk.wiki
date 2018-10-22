The *Payment Flow Service API* provides integration points for third party applications to be called and read/augment data at various stages of a flow. This page deals with how to use the API for payment applications specifically. If you are developing a VAA (Value Added Application), please see [Implementing Value Added Flow Services](vaa-api-integration) instead.

In order to develop a payment app, it is important to understand the various steps a payment goes through from initiation to completion and what data is passed between them at the various stages.

This guide will, together with JavaDocs and sample apps, provide you with a complete overview of this.

## Javadocs

Please see [Javadocs](javadocs).

## Samples

* Please see the `Payment Service Sample` as an example of how to use the API as a payment application.

## Prerequisites

Please see the [Flow Stages](flow-stages) page for an overview of how the flows work and what it means for a flow service. Then read [Intro to Payment Flow Services API](payment-flow-services-api-general) for an overall introduction to the API.

## Components

There are two relevant components for implementing a payment application of any kind.

- A content provider informing FPS and clients app what your application supports 
- One (or more) service(s) processing financial requests and optionally supporting a separate payment card reading stage

### PaymentFlowServiceInfoProvider

In order to let the system and other applications know what your payment application supports, you need to implement and register a subclass of `BasePaymentFlowServiceInfoProvider`. This is a base class that will require you to implement the `getPaymentFlowServiceInfo()` method. This method is called by the system upon app installation or when your app notifies FPS that the info has changed.

The `PaymentFlowServiceInfo` is constructed using a builder as outlined in the sample code.

```java

public class PaymentServiceInfoProvider extends BasePaymentFlowServiceInfoProvider {

    @Override
    protected PaymentFlowServiceInfo getPaymentFlowServiceInfo() {
        return new PaymentFlowServiceInfoBuilder()
                .withVendor("TheVendorName")
                .withDisplayName("Name of your application for UI presentation")
                .withCanPayAmounts(true, <supportedPaymentMethods>)
                .withCustomRequestTypes(<Any custom types you may support>)
                .withSupportedCurrencies(<list of supported currencies>)
                .withDefaultCurrency(<default currency>)
                .withLogicalDeviceId(<terminal id>)
                .withMerchants(<List of Merchant objects>)
                .withManualEntrySupport(<whether or not MOTO is supported>)
                .withSupportsAccessibilityMode(<whether or not you support visually impaired>)
                .build(getContext());
    }
}

```
The following fields are mandatory for payment applications

* Vendor
* Display name
* Supported currencies
* Default currency
* Payment methods (defaults to "card" if not set)
* Logical device id (terminal id)

You then need to expose this provider in the manifest. The main service further down will define how to find this provider.

> Expose the provider in the manifest

```xml

<provider
    android:name=".PaymentFlowServiceInfoProvider"
    android:authorities="<your_custom_authority>"
    android:exported="true"/>

```

In order to allow your service to invalidate outdated information, you can call `BasePaymentFlowServiceInfoProvider.notifyServiceInfoChange()` statically and FPS will invalidate any cached configuration data for your service and call your provider to get the new information.

### Services to process requests

There are three entry points into a payment application

* `TransactionRequest` for the `PAYMENT_CARD_READING` stage (optional)
* `TransactionRequest` for the `TRANSACTION_PROCESSING` stage (mandatory)
* `Request` for a `GENERIC` stage (technically optional)


`TRANSACTION_PROCESSING` is the only mandatory stage to implement as without it, a payment application would not be of any use. During this stage a payment application is typically interacting with a host or gateway, and determining the outcome of the transaction.

The `PAYMENT_CARD_READING` stage (described in detail [here](blarp)) is optional, but recommended where possible.

If the card has been read in the payment card reading step, card reading should of course not be performed again during transaction processing. It is up to the payment application to manage this internally.

Non-payment requests, like reversals and tokenisation, are processed in the `GENERIC` stage. Whereas it is optional for the payment application to support this stage, in practice it will be required in most cases to support the various common types of requests.

Below is an example of how to implement a service that exposes the three stages.

```java

public class PaymentService extends BasePaymentFlowService {

    @Override
    protected void onPaymentCardReading(CardReadingModel model) {
        // TODO handle
    }

    @Override
    protected void onTransactionProcessing(TransactionProcessingModel model) {
        // TODO handle
    }

    @Override
    protected void onGeneric(GenericStageModel model) {
        // TODO handle
    }

    @Override
    protected void onFinish(String clientMessageId) {
		 // TODO handle
    }
}

```

> And to expose this in the manifest

```xml

    <service
        android:name=".service.PaymentService"
        android:exported="true">
        <intent-filter>
            <action android:name="com.aevi.sdk.flow.action.PROCESS_GENERIC"/>
            <action android:name="com.aevi.sdk.flow.action.READ_PAYMENT_CARD"/>
            <action android:name="com.aevi.sdk.flow.action.PROCESS_TRANSACTION"/>
        </intent-filter>
    </service>

```

### Transaction Processing Response

When your payment app has finished processing the payment (approve or decline) you should construct an appropriate `TransactionResponse` object using the `TransactionResponseBuilder` retrieved via `TransactionProcessingModel.getTransactionResponseBuilder()`. At a minimum, the outcome must be set via calling either `approve()` or `decline()` on the builder. The response is then sent back via calling `TransactionProcessingModel.sendResponse()`. This method will generate the response from the builder and send it back to FPS.


### Payment Card Reading Response

If this stage is supported, the expectation is that a `Card` object is created and passed back on successful card reading. The card reading can have three outcomes, reflected by these three methods in `CardReadingModel`

* `approveWithCard(Card)` - If a card was read successfully
* `skipCardReading()` - If card reading should be bypassed in this stage (for whatever reason)
* `declineTransaction(String)` - If card reading failed and transaction should be declined

To finalise, call `sendResponse()` in the model.

All the various fields in `Card` are optional, but for this to be useful for any purpose, we recommend the following fields are populated;

- Card network / scheme
- Card entry method
- Card token

It should also be noted that it is expected that the payment application keeps track of what happend in this stage and acts accordingly in the processing stage later.

### Generic Response

The response here is managed via `GenericStageModel`. In terms of how to create a response for any given type, please see the [Reference Values](reference-values).

## Other considerations

### Receipts
