# Prerequisites

Please read the [SDK Overview](Overview) first.

# Introduction

This document describes how to use the Payment API, typically from a POS application.

This API allows developers to initiate a payment in order to charge a customer for provided goods or services.

## JavaDocs

Please see [Payment API JavaDocs](javadocs/payment-api/index.html).

# Getting started

The main entry point to the API is to first obtain an instance of the `PaymentClient`.
The `PaymentClient` exposes a range of functions for querying the system and initiating different actions.

> To get an instance of the `PaymentClient` within your application

```java

  PaymentClient paymentClient = PaymentApi.createPaymentClient(context);

```

In order to bind to the transaction service your application must also request the permission `com.aevi.permission.PAYMENT_ACTION`

> In your manifest

```xml
<uses-permission android:name="com.aevi.permission.PAYMENT_ACTION"/>
```