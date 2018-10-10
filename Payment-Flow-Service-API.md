The Payment Flow Service API allows third party applications to be called at different stages in a point of sale journey, where they can provide value added services.

The Payment Flow Service API provides an interface for payment services to implement in order to process financial transactions. Payment services are responsible for the sensitive payment processing steps that often involve payment card reading, PIN entry, communication with a bank host or gateway, etc. Payment services are typically, but not necessarily, built by acquirers or acquirer partners.

A payment flow service can also augment a request by providing value added services or discounts in the flow. Examples of such services are split bill, loyalty, charity donations and currency conversion. Applications providing these types of service are commonly referred to as Value Added Applications (VAAs), but in the context of this API they are referred to as flow services to distinguish them from client/POS applications.

In order to develop a payment flow app, it is important to understand the various steps a payment goes through from initiation to completion and what data is passed between them at the various stages.

This guide will, together with JavaDocs and sample apps, provide you with a complete overview of this.

## Javadocs

Please see [Javadocs](https://github.com/Aevi-UK/pos-flow-sdk/wiki/javadocs)

## Samples

* Please see the `Payment Service Sample` as an example of how to use this API as a payment application.
* Please see the `Flow Service Sample` as an example of how to use this API as a VAA.

## Overviews

* Please see the [Flow Services](flow-services) page for an overview of how the flows work and what it means for a flow application.
* Please see [Payment Services](payment-services) for an overview of payment service support before continuing here.

## Components

There are four relevant components for implementing a payment service.

- PaymentServiceInfoProvider (mandatory)
- PaymentCardReadingService (optional)
- PaymentProcessingService (mandatory)
- GenericRequestService (optional)

### PaymentServiceInfoProvider

In order to let the system and other applications know what your payment flow service supports, you need to implement and register a subclass of `BasePaymentFlowServiceInfoProvider`. This is a content provider base class that will require you to implement the `getPaymentFlowServiceInfo()` method. This method is called by the system to retrieve essential information about your payment flow service that is used to determine whether it can handle any particular request.

The `PaymentFlowServiceInfo` is constructed using a builder as outlined in the sample code.

> How to construct a `PaymentFlowServiceInfo` object for a payment service

```java

public class PaymentServiceInfoProvider extends BasePaymentFlowServiceInfoProvider {

    @Override
    protected PaymentFlowServiceInfo getPaymentFlowServiceInfo() {

        String[] supportedCurrencies = getContext().getResources().getStringArray(R.array.supported_currencies);
        String[] supportedPaymentMethods = getContext().getResources().getStringArray(R.array.payment_methods);

        return new PaymentFlowServiceInfoBuilder()
                .withVendor("AEVI")
                .withDisplayName("Payment Service Sample")
                .withCanPayAmounts(true, supportedPaymentMethods)
                .withCustomRequestTypes(FlowTypes.FLOW_TYPE_RESPONSE_REDELIVERY)
                .withSupportedCurrencies(supportedCurrencies)
                .withDefaultCurrency(supportedCurrencies[0])
                .withLogicalDeviceId(IdProvider.getTerminalId())
                .withMerchants(new Merchant(IdProvider.getMerchantId(), IdProvider.getMerchantName()))
                .withManualEntrySupport(false)
                .withSupportsAccessibilityMode(false)
                .build(getContext());
    }
}

```

> How to construct a `PaymentFlowServiceInfo` object for a VAA

```java
public class PaymentFlowServiceInfoProvider extends BasePaymentFlowServiceInfoProvider {

    @Override
    protected PaymentFlowServiceInfo getPaymentFlowServiceInfo() {
        return new PaymentFlowServiceInfoBuilder()
                .withVendor("AEVI")
                .withDisplayName("Flow Service Sample")
                .withCanAdjustAmounts(true)
                .withCanPayAmounts(true, PaymentMethods.LOYALTY_POINTS, PaymentMethods.GIFT_CARD, PaymentMethods.CASH)
                .withCustomRequestTypes(GenericRequestService.SHOW_LOYALTY_POINTS_REQUEST)
                .build(getContext());
    }
}
```

You then need to expose this provider in the manifest. The main service further down will define how to find this provider.

> Expose the provider in the manifest

```xml

<provider
    android:name=".PaymentFlowServiceInfoProvider"
    android:authorities="<your_custom_authority>"
    android:exported="true"/>

```

The information passed here is typically, but not necessarily, sourced from some form of acquirer terminal/device management system. In order to allow your service to invalidate outdated information, you can call `notifyServiceInfoChange()` on the provider and it will invalidate any cached configuration data for your service and request the new information.

// TODO fix below

### PaymentCardReadingService

In order to allow flow services to provide certain capabilities such as currency conversion, scheme surcharges, etc based on card information, the API and system separates card reading from transaction processing. To support this, the payment service itself must be split into two main parts, one for reading the payment card and one for processing the payment.

It should be noted that this step is _optional_ to support as it may not always be possible or desirable.

> To handle a payment card read request

```java

public class PaymentCardReadingService extends BasePaymentCardReadingService {

    @Override
    protected void readPaymentCard(TransactionRequest transactionRequest) {
        // Parse request and read card
    }
}

```

> And to expose this in the manifest

```xml

<service
    android:name=".PaymentCardReadingService"
    android:exported="true">
    <intent-filter>
        <action android:name="com.aevi.sdk.pos.flow.action.READ_PAYMENT_CARD"/>
    </intent-filter>
</service>

```

If it is supported, the expectation is that a `CardResponse` object is sent back with a populated `Card` model. All the various fields in `Card` are optional, but for this to be useful for any purpose, we recommend the following fields are populated;

- Card network / scheme
- Card entry method
- Card token

It should also be noted that it is expected that the payment service keeps track of any card session or similar internally in order to complete the transaction in the processing step later on. The payment services can match a previous card reading step during processing using the request id and/or provided card details.

### PaymentProcessingService

This is the only mandatory service to implement as without it, a payment service would be meaningless. This service is responsible for the transaction processing, typically interacting with a host or gateway, and determine the outcome of the transaction.

If the card has been read in the payment card reading step, card reading should of course not be performed again at this stage. It is up to the payment service to manage this internally.

In the manifest, this also needs to the configuration authority for the `PaymentServiceInfoProvider` implementation.

> To process a payment request

```java

public class PaymentProcessingService extends BasePaymentProcessingService {

    @Override
    protected void processTransaction(TransactionRequest transactionRequest) {
        // Process transaction
    }
}

```

> And to expose this in the manifest

```xml

<service
    android:name=".PaymentProcessingService"
    android:exported="true">
    <intent-filter>
        <action android:name="com.aevi.sdk.pos.flow.action.PROCESS_PAYMENT"/>
    </intent-filter>

    <meta-data
        android:name="configuration-authority"
        android:value="com.aevi.payment.demo.pa.config"/>

</service>

```
When your payment app has finished processing the payment (approve or decline) you should construct an appropriate `TransactionResponse` object using the `TransactionResponseBuilder`. This object should contain all transaction references that may be required for a future follow-on transaction. The `TransactionResponse` should then be returned to the FPS using the `finishWithResponse` method.

> Your payment application should ensure that a `TransactionResponse` object is ***ALWAYS*** returned to the FPS.

## Request validation

Requests are validated in two stages;
- First, by FPS when it receives the request. This will perform some basic sanity checks to ensure the request is well-formed and adheres to the rules.
- Second, FPS will filter out payment services that can not handle the request based on the request data and information provided by the payment service from its info provider.
- Third, payment services should perform basic validation to ensure the request can be handled, and otherwise reject it as soon as possible.
