This document describes how to use the Payment Initiation API, typically from a POS application. This API allows developers to initiate a payment in order to charge a customer for provided goods or services.

The API also provides access to a number of [flow client functions](Payment-Initiation-API#flowclient-functions) that provide developers with information about the flow services available, devices present in the environment as well as allowing developers to initiate a generic request which may not necessarily be payment related.

## Javadocs

[Javadocs](https://github.com/Aevi-UK/pos-flow-sdk/wiki/javadocs)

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

* [Querying for payment services](#querying-for-payment-services)
* [Initiate payments](#initiate-payments)
* [Initiate other financial requests](#initiate-financial-requests)
* [Subscribe to status updates](#subscribe-to-status-updates)

## Querying for payment services

There may be zero to multiple payment services available to handle any given request. The system performs filtering against the payment services based on the request data. However, it is highly advisable that your application checks what is supported beforehand to ensure the best possible experience for the merchant and customers.

Each payment service exposes a `PaymentServiceInfo` object that contains all the relevant information on what that payment service supports. You can query the system for all installed payment services and perform lookups against them as a whole, or as individual services.

> To query for installed payment services and their capabilities

```java
paymentClient.getPaymentServices()
    .subscribe(new Consumer<PaymentServices>() {
        @Override
         public void accept(PaymentServices paymentServices) throws Exception {
             // ...
         }
});
```

This will help you determine what is and what isn't supported, such as currencies, transaction types, etc. Please look at the Javadocs for full list of available information.

You can optionally specify what payment service you want to direct your payment request at by setting `paymentServiceId` in the `Payment` using the `id` from the relevant `PaymentServiceInfo` instance.

Note that if you specify a payment service that does not support your request, the request will fail with an error. If you don't specify a payment service, the processing service will filter the available services based on the request and either choose one automatically or let the merchant decide via a popup.

## Initiate payments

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

# Initiate financial requests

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

## Tokenisation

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

# FlowClient functions

As well as payment specific functions the PaymentClient API can be used to obtain some generic information about the flow apps and devices installed.

* [Querying for devices](#querying-for-devices)
* [Querying for flow services](#querying-for-flow-services)
* [Subscribing to event stream](#subscribing-to-event-stream)
* [Retrieving system settings](#retrieving-system-settings)

## Querying for devices

In a multi-device (sometimes referred to as integrated) scenario, it is possible for the client to specify which device it wants to target for the request. This is useful when there are multiple customer facing devices and you want the request directed to the device the customer is closest to. You can get the id from the `Device` object and then set that in the `Request` model, presumably from the merchant making a choice via device name.

```java
paymentClient.getDevices().subscribe(new Consumer<List<Device>>() {
     @Override
     public void accept(List<Device> devices) throws Exception {
         // Parse list     
     }
});

```

## Querying for flow services

You can query for all the flow services installed on this and any connected devices. This will return a `FlowServices` model which contains a list of all the flow services, and allows you to query them as a whole or individually.

```java
paymentClient.getFlowServices().subscribe(new Consumer<FlowServices>() {
     @Override
     public void accept(FlowServices flowServices) throws Exception {
         // Parse data
     }
});

```

## Subscribing to event stream

You can subscribe to a general event stream to receive notifications when the system state has changed in some way. Examples can be that a new device was added, a payment or flow service was added or removed, etc. The different types of events are defined in the `FlowEvent` object. The `FlowEvent` contains the type and a generic data field that will represent the data that has been changed. See the `SystemEventHandler` and `SystemEventFragment` in the `PaymentInitiationSample` for examples.

```java
paymentClient.subscribeToSystemEvents().subscribe(new Consumer<FlowEvent>() {
    @Override
    public void accept(FlowEvent event) throws Exception {
        // Check event     
    }
});
```

## Retrieving system settings

The POS Flow system is highly configurable and these settings impact the processing and result of any transaction. It is therefore relevant for a POS application to be able to retrieve this information for debugging or troubleshooting purposes. Please see the `PaymentInitiationSample` for details on how to parse this information.

```java
    paymentClient.getSystemSettings().subscribe(new Consumer<AdditionalData>() {
        @Override
        public void accept(AdditionalData additionalData) throws Exception {
            // See PaymentInitiationSample SystemSettingsFragment for details
        }
    });
```
