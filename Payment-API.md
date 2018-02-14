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

# Payment capabilities

> To query for installed payment services and their capabilities

```java
// You can either subscribe and get a callback for each payment service
transactionService.getPaymentServices().subscribe(new Consumer<PaymentServiceInfo>() {
            @Override
            public void accept(@NonNull PaymentServiceInfo paymentServiceInfo) throws Exception {
                Log.d(TAG, "vendor: " + paymentServiceInfo.getVendor());
                // Etc...
            }
        });

// Or you can retrieve them all as a list, which would often be more convenient
transactionService.getPaymentServices().toList().subscribe(new Consumer<List<PaymentServiceInfo>>() {
            @Override
            public void accept(@NonNull List<PaymentServiceInfo> paymentServiceInfos) throws Exception {
                // Parse paymentServicesInfos list
            }
        });

```

In order to find out what payment capabilities the payment services on the device offers, you can call `getPaymentServices()` as outlined in the sample on the right.

This will help you determine what is and what isn't supported, such as currencies, transaction types, etc.

It should be noted that there may be multiple payment services installed on a system. You can optionally specify what payment service you want to direct your payment request at by setting `paymentServiceId` in the `Request` from the relevant `PaymentServiceInfo` instance.

Note that if you specify a payment service that does not support your request, it will fail. Also note that if you don't specify a payment service, and there are more than one that is eligible to handle the request, the merchant/customer will get to make the choice.

# Requests

## Building a request

```java

String type = "pay";
Amounts amounts = new Amounts(1000, "GBP");

Request request = new Request.Builder()
        .withTransactionType(type)
        .withAmounts(amounts)
        .build();

```

In order to initiate a payment, a `Request` object needs to be built. This is done via using the `Request.Builder` class. At a minimum a `Request` must have a transaction type set. Depending on the request type a number of other parameters may also be required. For instance it makes sense that a "pay" (sale) request would require that at least a base amount be set.

The builder will allow you to specify things like,
- Transaction type
- Amounts
- Currency
- Payment service to use
- Enable/disable split
- Etc... (see javadocs for full info)

Note that the only validation that is done during Request construction is ensuring the transaction type is set. Any other logical validation will be  performed by the system and/or the payment service that processes the request.

Payment amounts are added to the `Request` using the `Amounts` object. This allows you to add a base amount, tip, other amount and set the currency for those.

As noted in the [Overview](index.html), the API types (such as transaction type) are generally String based to avoid restrictions. Please see [Reference Values](reference-values.html) for more information.

## Sending requests

```java
transactionService.processRequest(request).subscribe(new Consumer<Response>() {

      @Override
      public void accept(Response response) throws Exception {
          // do something with the response here
      }
  }, new Consumer<Throwable>() {
      @Override
      public void accept(@NonNull Throwable throwable) throws Exception {
          if(throwable instanceof MessageException) {
            // handle error here
          } else {
              Log.e(TAG, "Unknown error from transaction service", throwable);
          }
      }
  });
```

Once a request has been built it can be sent using the `TransactionService.processRequest()` method. This method returns an observable stream `Observable<Response>`. The request will be sent as soon as the stream is subscribed to and a `Response` object will be returned confirming the success of failure of the request.

It is also possible that an error can be thrown during this process if the transaction request fails for an unexpected reason. Therefore developers should ensure they include an `onError` function when subscribing. Errors from the payment service will be thrown as `MessageException` objects. `MessageException` objects contain an error code and a descriptive error message. The error code returned should be used to map the error to an internationalised message that is displayed to the user (if required). The descriptive message is returned for the purpose of helping you (as the developer) to debug problems and should not be directly displayed to user as it will only ever be returned in English.



## Request options

> Examples of how to set simple custom data via options

```java

  Request.Builder requestBuilder = new Request.Builder();

  requestBuilder.withOption("merchantId", "12345678");

```

Options can be added to any request in the form of key value pairs. The values can be of any type including complex objects, however during send and receipt of the objects the data is converted to and from JSON data internally. Therefore, if a complex object is used it must be capable of begin serialised and de-serialised to and from JSON (with GSON).

These options allow a developer to add any number extra details to a `Request` object. The details may be used by both flow apps and payment services at any point during a transaction. For instance a developer may add basket details that are used by a receipt printing flow application after the actual monetary transaction has taken place.

Several "common" optional model object types are included in the Payment API including objects such as Basket and Card. Please see [Reference Values](reference-values.html) for a full list.

`Request` options are also used to include previous transaction references into the request. Previous references are required in the case reversal, refund and completion types.

You can pass _any_ data here not defined in our docs, but of course, in order for a payment service (or flow app) to make use of this data, the data format / class must be known to them.

## Model objects

> A basic Request object when serialised may appear like the JSON below:

```json
{
  "id":"5327d5d3-b670-49ac-831c-208cc8de737e",
  "transactionType":"pay",
  "amounts":{
    "base":{"value":1000,"currency":"GBP"},
    "tip":{"value":0,"currency":"GBP"},
    "other":{"value":0,"currency":"GBP"}
  },
  "splitEnabled":false,
  "options":{"options":{}},
  "isExternalId":false,
  "source":"Aevi v3"
}

```

All objects sent between your application, flow applications and payment services are sent as JSON. This feature can be used in your own applications if you require to serialise these objects. For instance you application can easily save all transaction `Response` objects to disk using the `toJson()` method that is implemented via the `Jsonable` interface.
If you want to define your own models that you want to easily serialise and deserialise, you can follow the same pattern as is done internally in the system.

> Serialise and deserialise models

```java

import com.aevi.android.rxmessenger.JsonConverter;
import com.aevi.android.rxmessenger.Jsonable;

public class SomeModel implements Jsonable {

    @Override
    public String toJson() {
        return JsonConverter.serialize(this);
    }

    public static SomeModel fromJson(String json) {
        return JsonConverter.deserialize(json, SomeModel.class);
    }
}

```

## Request status information

```java

transactionService.getRequestStatus(request.getId()).subscribe(new Consumer<RequestStatus>() {
    @Override
    public void accept(@NonNull RequestStatus requestStatus) throws Exception {
        Log.d(TAG, String.format("Got status %s for request %s",
                            requestStatus.getStatus(), request.getId()));
    }
});

```

At any point during (or even before) a transaction is sent to payment service the status of the `Request` can be requested using the `getStatusRequest()` method. Again this method returns an observable stream of `RequestStatus` objects that will report the status of the request. If the request has not yet been sent to a payment service then the observable stream will not produce an event until the request is sent.

## Response
The response to a payment `Request` is returned in the form of a `Response` object.

To investigate the outcome of the request, you can call `response.getOutcome()`. This will return a `Request.Outcome` value that can be;
- FULFILLED - This essentially means success - in that the amounts defined in the request has been charged successfully
- PARTIALLY_FULFILLED - This means that parts of the amounts were successfully charged, but not all of it. See further down for more info.
- FAILED - No money was charged. See the FailureReason for more info (below).

In the case of the latter two options above, a `FailureReason` can be parsed to get a better idea of what went wrong;
- NONE - There was no failure
- CANCELLED - The payment was cancelled by the merchant before it could complete
- REJECTED - The request was rejected, either due to invalid data or because there was no payment service that could handle it
- DECLINED - The payment service declined the payment (for whatever reason, see transactionResponse.getResponseCode())
- TIMEOUT - The payment service and/or a flow app did not respond in time and the payment timed out
- ERROR - Some unexpected error caused the payment to fail

Due to the vast amount of possible failure reasons, not every reason can be represented. If you encounter failures during development, please check the logs for more info (Logcat).

There is also a convenience method, `response.isAllTransactionApproved()`,  that will help you determine whether all transactions were approved or not. It is important to realise that it is possible for the outcome to be _FULFILLED_ despite failed transactions. This is due to the way the payment flow operates, where a split app can split up the payment into multiple transactions, and it may choose to retry a transaction or move the balance forward, etc. The payment flow _only_ cares about ensuring the amounts requested are charged - it does not care how that is done.

_Important!_ You can check what the total amounts charged were by calling `response.getTotalAmountsProcessed()`. Due to the ability for flow apps to augment the requests, it is possible that the amounts processed is not equal to what you initially requested. Hence, you cannot assume that your requested amounts are the same as the amounts charged just because the outcome was fulfilled.

Last but not least, you can get the full list of transactions by calling `response.getTransactions()`. The `Transaction` contains the `TransactionRequest` that was passed to the payment service and the `TransactionResponse` that it responded with. The `TransactionResponse` object contains info specific to that transaction performed by a particular payment service. Note that each transaction can be handled by a different payment service.

The `TransactionResponse` contains;
- Outcome - Approved or Declined
- Response code - The response code, which is payment service (protocol, region, etc) specific
- Payment method - What method was used for payment (card, cash, etc)
- Amounts - The amounts processed (may not equal the TransactionRequest amount)
- Card - The details of the card used, if any, for the transaction

### Partially fulfilled
Partially fulfilled outcomes would be rare and most likely caused by some irregularity like errors, network issues, etc.

It is however essential that your application can manage this outcome if you do enable split transactions in your requests. There are a few different approaches to take in this scenario;
- You can initiate a new request with the remaining balance
- You can "give up" and cancel the purchase, in which case you _must_ ensure to reverse the transactions that were approved. Otherwise the customer would be charged for parts of the purchase.

It is advisable to offer these options in your app to the merchant as he/she would be in the best position to make this decision.

## Flow application trace
You can review what flow applications were called and what data they augmented, if any, as part of the payment processing or your request.

The `FlowAppInfo` model contains information such as application name, what flow category it is in and what data it augmented.

You can get this information as follows;
- `response.getExecutedPreFlowApp()`
- `response.getExecutedPostFlowApp()`
- `transactionResponse.getExecutedFlowApps()`

# Tokenisation

```java

transactionService.generateToken().subscribe(new Consumer<TokenResponse>() {
    @Override
    public void accept(@NonNull TokenResponse tokenResponse) throws Exception {
        // do something with token here
    }
}, new Consumer<Throwable>() {
    @Override
    public void accept(@NonNull Throwable throwable) throws Exception {
        Log.e(TAG, "Error during tokenisation", throwable);
    }
});

```

```javascript


```

Tokenisation allows a token to be generated from a payment card by a payment application. This token can then be used for subsequent transactions with the same payment application. The token can also be used as a key against which to store information about a particular customer, this is useful in many scenarios such as loyalty applications etc.

As with transaction requests the `generateToken()` method returns a single (`Single<TokenResponse>`) that should be subscribed to, to obtain the response.

During the tokenisation process the customer will be asked to present their card which is used by the payment service to generate the token. The token will be unique to the card but will contain no sensitive or identification data and can therefore be saved by the developer without violation of PCI rules.

As per the `processRequest()` method errors can result from this call and will be returned as `MessageException` objects in the `onError` capture for the stream.

The `Token` model contains three fields;
- value - The generated token value
- source - The source of the token (such as "card")
- algorithm - The algorithm used to generate the token (optional)

## Using request tokens

```java

  Request request = new Request.Builder()
          .withTransactionType(type)
          .withAmounts(amounts)
          .withCardToken(token.getValue())
          .build();

```

Once a token has been obtained it can be used for further requests for a customer by setting it during the build of the `Request` using the `withCardToken` method.

# Errors

<aside class="notice">Errors can be returned from all `TransactionService` methods. These errors are normally thrown as `MessageException` objects.</aside>


Error Code | Meaning
---------- | -------
invalidStatus |
permissionDenied |
noTransactionFound |
paymentAppFailed |
unsupportedOperation |
invalidRequest |
unexpectedError |
