This document describes how to use the Payment Initiation API, typically from a POS application. This API allows developers to initiate a payment in order to charge a customer for provided goods or services.

The API also provides access to a number of [general functions](Payment-Initiation-API#general-functions) that provide developers with information about the flow services available, devices present in the environment as well as system settings and the ability to subscribe to system events.

## Javadocs

[Javadocs](https://github.com/Aevi-AppFlow/pos-android-sdk/wiki/javadocs)

## Samples

Please see the `Payment Initiation Sample` for extensive examples of how to use this API.

# Getting started

The main entry point to the API is via the `PaymentApi` class. From here you can retrieve the client object that allows you to interact with different parts of the API.

```java

  // You must check that the processing service is installed, and if not, show message to merchant to contact support
  if(!PaymentApi.isProcessingServiceInstalled(context)) {
       // Show error message and exit
  }
  PaymentClient paymentClient = PaymentApi.getPaymentClient(context);
```

# PaymentClient functions

* [Querying for information](#querying-for-information)
* [Initiate flow](#initiate-flow)
* [Subscribe to status updates](#subscribe-to-status-updates)
* [Subscribe to system events](#subscribe-to-system-events)

## Querying for information

There are various pieces of information available that will impact what kind of flows can be initiated and what data can be defined in the request.

The `PaymentSettings` model exposes useful information such as

* Information about installed flow services
* Flow configurations
* FPS settings

> To query for payment settings

```java
paymentClient.getPaymentSettings()
    .subscribe(new Consumer<PaymentSettings>() {
        @Override
         public void accept(PaymentSettings paymentSettings) throws Exception {
             // ...
         }
});
```

### Payment flow services
Via `paymentSettings.getPaymentFlowServices()`, you can query for collated information across all flow services, or from a specific flow service

* Supported currencies
* Supported payment methods
* Custom request types
* The functions of a flow service
    * What stages it supports 
    * Whether it can update amounts
    * Whether it can pay amounts
    * And much more...

This, in combination with the information from the next section, will help you determine what is possible on any given device.

### Flow configurations
The `FlowConfigurations` model returned via `paymentSettings.getFlowConfigurations()` exposes information about all the active flows in FPS.

The flow configurations single-handedly determine what functions are available for a client application, such as whether refund is supported or whether a sale can be split or not. These flow configurations are generally defined by AEVI and/or the acquirer/bank to match the requirements for the environment in which they will be used.

It is assumed that most client applications have a particular range of function it supports. The API here is tailored for this, and allowing the client to

* Check whether a given flow type (such as "sale") is supported
* Get the defined flows for that flow type (can be zero to many)
* Check what stages are defined for a given flow
* Etc...

It is also possible to get or stream all the available flow configs and perform Rx filtering on these to get the results required.

### FPS Settings
FPS, the Flow Processing Service, can to some extent be configured by acquirers and/or merchants.

Examples of such settings are

* Various timeouts relating to flow execution
* Feature toggles (such as currency conversion, multi-device, etc)
* UI theming, show/hide controls, etc

These settings can be retrieved via `paymentSettings.getFpsSettings()`.

## Initiate a flow
There are two ways to initiate a flow via `PaymentClient`.

* `initiatePayment(Payment payment)`
* `initiateRequest(Request request)`

The distinction between a `Payment` and a `Request` comes down to that in the case of `Payment`, some client-defined amount of money is being transferred as a result of it. Examples are sale (aka purchase), refund, pre-authorisation, etc. These all involve money being moved from one entity to another - customer to merchant or vice versa, as defined by the client application. The `Payment` model is quite well-defined to support such use cases, which are the foundation of any POS environment.

On the other hand, in the world of point of sale and payments, there are various other functions that do not meet the critera above, such as tokenisation, batch closure, receipt or printing requests, reversals/voids, etc. There are a wide range of general and bespoke functions that a client app may need to initiate based on the environment it is built for.

In order to support such a wide range of different types of functions, the `Request` / `Response` model pair was created to allow for fully custom data being passed in either direction. What data is relevant for any given request is defined by its _request type_.



### Building a request

In order to initiate a payment, a `Payment` object needs to be built. This is done via using the `PaymentBuilder` class. At a minimum a `Payment` must have a transaction type and amounts set. Depending on the transaction type, a number of other parameters may also be required. The transaction type set for each `Payment` is a String and should match a transaction type for one of the installed payment services.

```java

String transactionType = "pay";
Amounts amounts = new Amounts(1000, "GBP");

Payment request = new PaymentBuilder()
        .withTransactionType(transactionType)
        .withAmounts(amounts)
        .build();

```

The builder will allow you to specify things like,
- Transaction type
- Amounts
- Currency
- Payment service to use
- Enable/disable split
- Etc... (see javadocs for full info)

Note that the only validation that is done during request construction is ensuring that a transaction type is set. Any other logical validation will be performed by the system and/or the payment service that processes the request.

Payment amounts are added to the `Payment` using the `Amounts` object. This allows you to add a base amount, any additional amounts (such as tip) and an associated currency.

As noted in the [Overview](overview), the API types (such as transaction type) are generally String based to avoid restrictions. Please see [Reference Values](reference-values) for more information.

### Sending requests

Once a request has been built it can be sent using the `initiatePayment()` method. This method returns a `Single<PaymentResponse>`. The request will be sent as soon as the single is subscribed to and a `PaymentResponse` object will be published confirming the success of failure of the request. Only in rare circumstances will an exception be propagated back.

```java
paymentClient.initiatePayment(request).subscribe(new Consumer<PaymentResponse>() {

      @Override
      public void accept(PaymentResponse response) throws Exception {
          // Parse the response
      }
  }, new Consumer<Throwable>() {
      @Override
      public void accept(@NonNull Throwable throwable) throws Exception {
          // Handle exception   
      }
  });
```

It is also possible to specify a `paymentServiceId` to force the use of a particular payment app, or a `deviceId` to specify what device to execute the payment on (provided multi-device is enabled).

```java
paymentClient.initiatePayment(request, paymentServiceId, deviceId).subscribe(new Consumer<PaymentResponse>() {

      @Override
      public void accept(PaymentResponse response) throws Exception {
          // Parse the response
      }
  }, new Consumer<Throwable>() {
      @Override
      public void accept(@NonNull Throwable throwable) throws Exception {
          // Handle exception   
      }
  });
```

It is possible that an error can be thrown during this process if the transaction request fails for an unexpected reason. Therefore developers should ensure they include an `onError` function when subscribing. Errors from the payment service will generally be thrown as `MessageException` objects. `MessageException` objects contain an error code and a descriptive error message. The error code returned should be used to map the error to an internationalised message that is displayed to the user (if required). The descriptive message is returned for the purpose of helping you (as the developer) to debug problems and should not be directly displayed to user as it will only ever be returned in English.

### Custom data

Custom, optionally typed, data can be added to any request in the form of key value pairs. The values can be of any type including complex objects, however during send and receipt of the objects the data is converted to and from JSON data internally. Therefore, if a complex object is used it must be capable of being serialised and de-serialised to and from JSON (we use GSON internally).

> Examples of how to set simple custom data via options

```java

  PaymentBuilder requestBuilder = new PaymentBuilder();

  requestBuilder.addAdditionalData("merchantId", "12345678");
  Customer customer = new Customer("12345");
  customer.setFullName("John Doe");
  requestBuilder.addAdditionalData("customer", customer);

```

This additional data allows a developer to add any number extra details to a `Payment` object. The details may be used by both flow apps and payment services at any point during a transaction. For instance a developer may add basket details that are used by a receipt printing flow application after the actual monetary transaction has taken place.

Several "common" optional model object types are included in the Payment API including objects such as Basket and Card. Please see [Reference Values](reference-values.html) for a full list.

`Payment` data are also used to include previous transaction references into the request. Previous references are required in the case reversal, refund and completion types.

You can pass _any_ data here not defined in our docs, but of course, in order for a payment service (or flow app) to make use of this data, the data format / class must be known to them. It is possible for applications (such as a POS app and a payment app) to define their own models and pass around as additional data.

### Model objects

> A basic Payment object when serialised may appear like the JSON below:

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

All objects sent between your application, flow applications and payment services are sent as JSON. This feature can be used in your own applications if you require to serialise these objects. For instance you application can easily save all transaction `PaymentResponse` objects to disk using the `toJson()` method that is implemented via the `Jsonable` interface.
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

At any point during payment processing, the status of the `Payment` can be queried synchronously using the `getCurrentPaymentStatus()` method. It is however generally more useful to subscribe to status updates for a particular payment as per below.

```java

paymentClient.subscribeToStatusUpdates(request.getId()).subscribe(new Consumer<RequestStatus>() {
    @Override
    public void accept(@NonNull RequestStatus requestStatus) throws Exception {
        Log.d(TAG, String.format("Got status %s for request %s",
                            requestStatus.getStatus(), request.getId()));
    }
});

```

## PaymentResponse
The response to a `Payment` is returned in the form of a `PaymentResponse` object.

To investigate the outcome of the request, you can call `response.getOutcome()`. This will return a `PaymentRequest.Outcome` value that can be;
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

## Initiate financial requests

In addition the initiating payments which are focused around amount-driven transactions, the API also provides a mechanism to process generic requests. Examples of such requests are reversals, tokenisation, batch close, etc.

For these types of requests to be useful, all applications must know what data to expect for any given request type. Please see [Reference Values](reference-values) for common requests. In addition, it is possible for applications to define their own models/contracts to support custom use cases.

```java
Request request = new Request("type");
request.addAdditionalData("dataKey", "dataValue");
paymentClient.processRequest(request).subscribe(new Consumer<Response>() {
     @Override
     public void accept(Response response) throws Exception {
         // Parse response
     }
});

```
Note that this call is just a convenience wrapper around the `processRequest` function in Flow API as described [here](flow-api#process-requests).

Below is a walkthrough of the common requests.

### Tokenisation

Tokenisation allows a token to be generated by a payment application. The source of the token is typically a payment card, but the API does not dictate how the token is generated. This token can then be used for subsequent transactions with the same payment application. The token can also be used as a key against which to store information about a particular customer, this is useful in many scenarios such as loyalty applications etc.


```java
Request request = new Request("tokenisation");
paymentClient.processFinancialRequest(request).subscribe(new Consumer<Response>() {
     @Override
     public void accept(Response response) throws Exception {
         if (response.wasSuccessful()) {
            Token token = response.getResponseData()).getValue("token", Token.class));
            Log.d(TAG, "Token generated: " + token.getValue());
         }
     }
});

```

Any provided token generated from a card can then be used when initiating a payment.

```java

  Payment request = new PaymentBuilder()
          .withTransactionType(type)
          .withAmounts(amounts)
          .withCardToken(token)
          .build();

```
## Subscribe to status updates

If required, your application can subscribe to status updates for a particular request as per below.

```java

    paymentClient.subscribeToStatusUpdates(payment.getId()).subscribe(new Consumer<RequestStatus>() {
        @Override
        public void accept(RequestStatus requestStatus) throws Exception {
            // View status
        }
    });

```

At the moment, the statuses being sent through map to the stages a flow goes through for a request. In the future, this may be expanded to more fine-grained statuses.
