# Prerequisites

Please read the [SDK Overview](index.html) first.

# Introduction

This document describes how to use the Payment API.

This API allows developers to initiate a payment in order to charge a customer for provided goods or services.

## JavaDocs

Please see [Payment API JavaDocs](javadocs/payment-api/index.html).

# Getting started

The main entry point to the API is to first obtain an instance of the `TransactionService`.
This object can then be used to perform transactions and other requests with payment services.

> To get an instance of the TransactionService within your application

```java

  TransactionService transactionService = PaymentApi.createTransactionService(context);

```

```javascript
const AeviSdk = require('aevisdk');

let transactionService = AeviSdk.createTransactionService();
```

In order to bind to the transaction service your application must also request the permission `com.aevi.permission.PAYMENT_ACTION`

> In your manifest

```xml
<uses-permission android:name="com.aevi.permission.PAYMENT_ACTION"/>
```

<aside class="notice">
Its is assumed that at this point the application has access to the Android `Context` this can be the `Application` or `Activity` `Context`. Ideally this code would be contained inside a suitable application scope object such as a Dagger `Module`.
</aside>