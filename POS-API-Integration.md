This document describes how to use the Payment Initiation API, typically from a POS application. This API allows developers to initiate a payment in order to charge a customer for provided goods or services.

The API also provides access to a number of that provide developers with information about the flow services available, devices present in the environment as well as system settings and the ability to subscribe to system events.

## Javadocs

[JavaDocs](javadocs)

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
* [Query for connected devices](#querying-for-devices)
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

In order to support such a wide range of different types of functions, the `Request` / `Response` model pair was created to allow for fully custom data being passed in either direction. Via this approach, we can also allow flow services to define their own custom requests, which they can advertise via the `PaymentFlowServiceInfo` for clients to review.

What data is relevant for any given request is defined by its _request type_. Please see the documentation in [Reference Values](reference-values) for a full list of types and associated data.

### Make a payment

In order to make a payment, a `Payment` object needs to be built. This is done via using the `PaymentBuilder` class. At a minimum a `Payment` must have a flow name and amounts set. Depending on the type of flow being initiated, other parameters may be defined as well.

```java

String flowName = "sampleSale";
Amounts amounts = new Amounts(1000, "GBP");

PaymentBuilder paymentBuilder = new PaymentBuilder()
        .withPaymentFlow(flowName)
        .withAmounts(amounts);

```

For sale/purchase type of flows, there are a few additional relevant fields.

You can define and provide basket details, so that other applications in the flow can use that information to provide value added services, like applying item based discounts, or print as line items on a receipt.

```
Basket basket = new Basket("myBasket");
basket.addItems(new BasketItemBuilder().withLabel("myBasketItem").withCategory("itemCategory").withAmount(500).build());
paymentBuilder.withBasket(basket);
```

You can ask for the payment to be split across multiple transactions. This is typically used to split a bill across multiple customers in a restaurant for example.

```
paymentBuilder.withSplitEnabled(true);
```

If you have access to a card token for the payment application to use, you can provide it via
```
paymentBuilder.withCardToken(token);
```

In general for payment requests, you can also specify customer details, and set any custom data you like.

```
Customer customer = getCustomerDetails();
paymentBuilder.withCustomer(customer);

// Add some bespoke data (value can be of any type)
paymentBuilder.addAdditionalData("myDataKey", "myDataValue");
```

Once you have finished building your payment, you can send it off to FPS.

```java
paymentClient.initiatePayment(paymentBuilder.build()).subscribe(new Consumer<PaymentResponse>() {

      @Override
      public void accept(PaymentResponse response) throws Exception {
          // Parse the response - see section further down
      }
  }, new Consumer<Throwable>() {
      @Override
      public void accept(@NonNull Throwable throwable) throws Exception {
          // Handle exception   
      }
  });
```

It is possible that an error can be thrown during this process if the request fails for an unexpected reason. Therefore developers should ensure they include an `onError` function when subscribing. Errors from the payment service will generally be thrown as `MessageException` objects. `MessageException` objects contain an error code and a descriptive error message. The error code returned should be used to map the error to an internationalised message that is displayed to the user (if required). The descriptive message is returned for the purpose of helping you (as the developer) to debug problems and should not be directly displayed to user as it will only ever be returned in English.

There are cases, due to the nature of Android lifecycles, where you may not receive the response back via your subscriber. We'll discuss that later down on this page.


#### Subscribing to payment status updates

It is possible to subscribe to listen to progress updates for the payment flow being processed. This will typically tell you what flow stage has been entered, and/or what application is being processed.

Note that this feature is mainly useful for multi-device scenarios, where the actual flow is executed on a customer facing device, and the POS app on the merchant facing device can use this to provide visual progress feedback to the merchant.

```java

paymentClient.subscribeToStatusUpdates(request.getId()).subscribe(new Consumer<RequestStatus>() {
    @Override
    public void accept(@NonNull RequestStatus requestStatus) throws Exception {
        Log.d(TAG, String.format("Got status %s for request %s",
                            requestStatus.getStatus(), request.getId()));
    }
});

```

#### Parsing the PaymentResponse
The response to a `Payment` is returned in the form of a `PaymentResponse` object.

To investigate the outcome of the request, you can call `response.getOutcome()`. This will return a `PaymentRequest.Outcome` value that can be;

- FULFILLED - This essentially means success - in that the full amounts defined in the request has been processed successfully
- PARTIALLY_FULFILLED - This means that parts of the amounts were successfully processed, but not all of it. See further down for more info.
- FAILED - No money was charged. See the FailureReason for more info (below).

In the case of the latter two options above, a `FailureReason` can be parsed to get a better idea of what went wrong;

- NONE - There was no particular failure
- CANCELLED - The payment was cancelled by the merchant before it could complete
- REJECTED - The request was rejected, either due to invalid data or because there was no payment service that could handle it
- DECLINED - The payment service declined the payment (for whatever reason, see transactionResponse.getResponseCode())
- TIMEOUT - The payment service and/or a flow app did not respond in time and the payment timed out
- ERROR - Some unexpected error caused the payment to fail

Due to the vast amount of possible failure reasons, not every reason can be represented. If you encounter failures during development, please check the FPS system audit or request logs in the "Flow Settings" app, or use Logcat.

There is also a convenience method, `response.isAllTransactionApproved()`,  that will help you determine whether all transactions were approved or not. It is important to realise that it is possible for the outcome to be _FULFILLED_ despite failed transactions. This is due to the way the payment flow operates, where a split app can split up the payment into multiple transactions, and it may choose to retry a transaction or move the balance forward, etc. The payment flow _only_ cares about ensuring the amounts requested are processed - it does not care how that is done.

_Important!_ You can check what the total amounts charged were by calling `response.getTotalAmountsProcessed()`. Due to the ability for flow apps to add and pay amounts, it is possible that the amounts processed is not equal to what you initially requested. Hence, you cannot assume that your requested amounts are exactly the same as the amounts processed just because the outcome was fulfilled.

Last but not least, you can get the full list of transactions by calling `response.getTransactions()`. The `Transaction` contains the `TransactionRequest` that was passed to the payment service and the `TransactionResponse` that it responded with. The `TransactionResponse` object contains info specific to that transaction performed by a particular payment service. Note that each transaction can be handled by a different payment service.

The `TransactionResponse` contains;

- Outcome - Approved or Declined
- Response code - The response code, which is payment service (protocol, region, etc) specific
- Payment method - What method was used for payment (card, cash, etc)
- Amounts - The amounts processed (may not equal the TransactionRequest amount)
- Card - The details of the card used, if any, for the transaction

##### Partially fulfilled
Partially fulfilled outcomes should generally be rare, but can happen as a result of a split transaction getting cancelled, or the payment app doing a partial auth, or some unexpected error in the flow.

It is however essential that your application can manage this outcome. There are a few different approaches to take in this scenario;

- You can initiate a new request with the remaining balance
- You can "give up" and cancel the payment. In the case of split transactions, you _must_ ensure to reverse the transactions that were approved.

It is advisable to offer these options in your app to the merchant as he/she would be in the best position to make this decision.

#### Flow application trace
You can review what flow applications were called and what type of data they may have augmented, if any, as part of the payment processing or your request.

The `FlowAppInfo` model contains information such as application name, what flow stage it was in and what type of data it augmented.

You can get this information as follows;

- `response.getExecutedPreFlowApp()`
- `response.getExecutedPostFlowApp()`
- `transactionResponse.getExecutedFlowApps()` from one of the transaction responses

### Initiate a generic request

As mentioned above, examples of generic requests are tokenisation, reversal or dynamic types as supported by flow services.

For these types of requests to be useful, all applications must know what data to expect for any given request type. Please see [Reference Values](reference-values) for common requests and code snippets for creating requests and responses. For dynamic types reported by flow services - !!!!! **FIXME** !!!!! - how do we document data for these!?

```java
String flowName = getFlowForType("type");
Request request = new Request(flowName);
request.addAdditionalData("dataKey", "dataValue");
paymentClient.initiateRequest(request).subscribe(new Consumer<Response>() {
     @Override
     public void accept(Response response) throws Exception {
         // Parse response
     }
});

```

## Querying for devices

Note! Multi-device, whilst technically supported, is unfortunately not enabled in AppFlow v1 and v2.

In a multi-device (sometimes referred to as integrated) scenario, it is possible for the client to specify which device it wants to target for the request. This is useful when there are multiple customer facing devices and you want the request directed to the device the customer is closest to. You can get the id from the `Device` object and then set that in the `Request` model, presumably from the merchant making a choice via device name.

```java
paymentClient.getDevices().subscribe(new Consumer<List<Device>>() {
     @Override
     public void accept(List<Device> devices) throws Exception {
         // Parse list     
     }
});

```

## Subscribing to system events

You can subscribe to a stream to receive notifications when the system state has changed in some way. Examples can be that a new device was added, a flow service was added or removed, etc. The different types of events are defined in the `FlowEvent` object. The `FlowEvent` contains the type and a generic data field that will provide more information about what has changed. Review [Reference Values](reference-values) for what event types there are and what data they may provide.

```java
paymentClient.subscribeToSystemEvents().subscribe(new Consumer<Event>() {
    @Override
    public void accept(FlowEvent event) throws Exception {
        // Check event     
    }
});
```
