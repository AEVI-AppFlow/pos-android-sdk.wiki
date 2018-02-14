# Prerequisites

Please read the [SDK Overview](index.html) first.

# Introduction

The Payment Service API provides an interface that a payment service can use so that it can be identified by the system and tis capable of handling payment requests initiated via the Payment API. It is intended for payment service/application developers, typically targeting particular acquirers or payment gateways.

Note that this documentation is purely for implementing support for the Payment API requests. It is not to be confused with a "Payment Processing API" which typically offers things like payment card reading, EMV, PIN entry, key management, etc.

## JavaDocs

Please see [Payment Service API JavaDocs](javadocs/payment-service-api/index.html).

# Components

There are four relevant components that form what we refer to as a "payment service".

- PaymentServiceInfoProvider
- PaymentCardReadingService
- PaymentProcessingService
- TokenizeService

## PaymentServiceInfoProvider
> How to construct a PaymentServiceInfo object

```java

public class PaymentServiceInfoProvider extends BasePaymentServiceInfoProvider {

    @Override
    protected PaymentServiceInfo getServiceInfo() {
        return new PaymentServiceInfoBuilder()
                        .withVendor("myVendor")
                        .withVersion(myVersion)
                        .....(etc)
                        .build();
    }
}

```

> Expose the provider in the manifest

```xml

<provider
    android:name=".PaymentServiceInfoProvider"
    android:authorities="com.aevi.payment.example.pa.config"
    android:exported="true"
    android:permission="com.aevi.permission.READ_PAYMENT_APP_CONFIGURATION"/>

```

In order to let the system and other applications know what your payment service supports, you need to implement and register a subclass of `BasePaymentServiceInfoProvider`. This is a content provider base class that will require you to implement the `getServiceInfo()` method. This method will be called by the system to obtain relevant information about your payment service.

The `PaymentServiceInfo` is constructed using a builder as outlined in the sample code.

The information passed here is typically sourced from some form of terminal/device management system. In order to allow your service to invalidate outdated information, you can call `notifyConfigurationChange()` on the provider and it will invalidate any cached configuration data for your service and re-query for it.

## PaymentCardReadingService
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
    android:exported="true"
    android:permission="com.aevi.permission.PAYMENT_CONTROL_SERVICE">
    <intent-filter>
        <action android:name="com.aevi.payment.READ_PAYMENT_CARD"/>
    </intent-filter>
</service>

```

In order to allow third party applications to provide certain capabilities such as currency conversion, scheme surcharges, etc, information about the payment card is required before any transaction takes place. To achieve this, the payment service itself is split into two main parts, one for reading the payment card and one for processing the payment.

It should be noted that this step is _optional_ to support as it may not always be possible or desirable.

If it is supported, the expectation is that a `CardResponse` object is sent back with a populated `Card` model. All the various fields in `Card` are optional, but for this to be useful for any purpose, we recommend the following fields are populated;

- Card network / scheme
- Card entry method
- Card token

It should also be noted that the payment service keeps track of the card details internally in order to complete the transaction in the processing step later on. This would typically be done by persisting the transaction details with the id of the transaction request.

### Chip/contact cards

For contactless and magstripe transactions, the card interaction is (typically) completed in a single step, which presents no issues for this step.
Chip (contact) cards may however present a challenge as it requires card interaction up until the point of payment processing. Whether or not this step can be supported or not (with a pause in the middle of the contact EMV session) is most likely device dependent.

For this step to be useful for chip/contact scenarios, we recommend that the session is "paused" after application selection, so that the relevant information about the chosen application can be provided back in the response.

## PaymentProcessingService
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
    android:exported="true"
    android:permission="com.aevi.permission.PAYMENT_CONTROL_SERVICE">
    <intent-filter>
        <action android:name="com.aevi.payment.PROCESS_PAYMENT"/>
    </intent-filter>

    <meta-data
        android:name="configuration-authority"
        android:value="com.aevi.payment.demo.pa.config"/>

    <meta-data
        android:name="payment-service-label"
        android:value="My payment service"/>
</service>

```

Provision of this service is mandatory for any payment service. This service is responsible for processing a transaction request and sending a transaction response indicating the success or failure of the transaction.

If the card has been read in the payment card reading step, card reading should of course not be performed again at this stage. It is up to the payment service to manage this internally.

This processing service is considered the main entry point of the payment service. It also defines the configuration authority for the `PaymentServiceInfoProvider` implementation, as well as an optional "payment-service-label" which is used to represent this service in the user interface where required. This is especially useful if the application (apk) provides more than one payment serivce. If the label is not defined, the application name will be used.

# Guidelines

First please see the overall app guidelines here...link

- Offering cancellation options
- Handle resume requests gracefully
- Back/home buttons
- Timeouts

# Request validation

Requests are validated in two stages;
- First, by the Aevi payment system itself when it receives the request. This will perform some basic sanity checks to ensure the request is well-formed and adheres to the rules.
- Second, by the payment service that processes the request. Here your payment service will ensure that it can handle this particular request based on its parameters (such as transaction type and currency).

It is essential that you do perform these checks first thing when you have received a request and reject it as soon as possible if it can't be handled.

# Architecture

It should be noted that there is no limitation on how many payment services a single apk can provide.