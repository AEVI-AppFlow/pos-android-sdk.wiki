The Payment Service API provides an interface for payment services to implement in order to process transactions. Payment services differ to flow services in that they are responsible for the sensitive payment processing steps that often involve payment card reading, PIN entry, communication with a bank host or gateway, etc. Payment services are typically, but not necessarily, built by acquirers or acquirer partners.

## Javadocs

Please see [Javadocs](https://s3-eu-west-1.amazonaws.com/pos-flow-docs/javadocs/latest/payment-service-api/index.html)

## Samples

Please see the `Payment Service Sample` as an example of how to use this API.

## Overview

Please see [Payment Services](payment-services) for an overview of payment service support before continuing here.

## Components

There are four relevant components for implementing a payment service.

- PaymentServiceInfoProvider (mandatory)
- PaymentCardReadingService (optional)
- PaymentProcessingService (mandatory)
- GenericRequestService (optional)

### PaymentServiceInfoProvider

In order to let the system and other applications know what your payment service supports, you need to implement and register a subclass of `BasePaymentServiceInfoProvider`. This is a content provider base class that will require you to implement the `getPaymentServiceInfo()` method. This method is called by the system to retrieve essential information about your payment service that is used to determine whether it can handle any particular request.

The `PaymentServiceInfo` is constructed using a builder as outlined in the sample code.

> How to construct a PaymentServiceInfo object

```java

public class PaymentServiceInfoProvider extends BasePaymentServiceInfoProvider {

    @Override
    protected PaymentServiceInfo getPaymentServiceInfo() {
        return new PaymentServiceInfoBuilder()
             .withVendor("myVendor")
             .withVersion("myVersion")
             .withDisplayName("myPaymentApp")
             .....(etc)
             .build();
    }
}

```

You then need to expose this provider in the manifest. The main service further down will define how to find this provider.

> Expose the provider in the manifest

```xml

<provider
    android:name=".PaymentServiceInfoProvider"
    android:authorities="<your_custom_authority>"
    android:exported="true"/>

```

The information passed here is typically, but not necessarily, sourced from some form of acquirer terminal/device management system. In order to allow your service to invalidate outdated information, you can call `notifyPaymentServiceInfoChange()` on the provider and it will invalidate any cached configuration data for your service and request the new information.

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

### Handling different presentation methods

On a standard payment device, a card can be presented via inserting the card (contact), tapping the card (contactless) or swiping the card (magstripe).

Depending on what method is used, and how the device/vendor specific SDK to read payment cards functions, it may or may not be possible to support this step.

For magstripe, which is very rare now in large parts of the world, supporting this should generally be trivial.

For contactless, the feasability of supporting this is very much down to EMV configuration and acquirer rules.

For contact, this may also present a challenge as it normally requires a series of steps involving interaction with the card holder. Whether or not this step can be supported or not (with a pause in the middle of the contact EMV session) is most likely device and acquirer dependent.

For this step to be useful for contact scenarios, we recommend that the session is "paused" after application selection, so that the relevant information about the chosen application can be provided back in the response.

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
        <action android:name="com.aevi.payment.PROCESS_PAYMENT"/>
    </intent-filter>

    <meta-data
        android:name="configuration-authority"
        android:value="com.aevi.payment.demo.pa.config"/>

</service>

```

## Guidelines

First please see the overall app guidelines here...link

- Offering cancellation options
- Handle resume requests gracefully
- Back/home buttons
- Timeouts

## Request validation

Requests are validated in two stages;
- First, by the Aevi payment system itself when it receives the request. This will perform some basic sanity checks to ensure the request is well-formed and adheres to the rules.
- Second, by the payment service that processes the request. Here your payment service will ensure that it can handle this particular request based on its parameters (such as transaction type and currency).

It is essential that you do perform these checks first thing when you have received a request and reject it as soon as possible if it can't be handled.

## Architecture

It should be noted that there is no limitation on how many payment services a single apk can provide.