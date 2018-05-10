The Flow API is domain agnostic "base" API, meaning that it's not related to any particular domain (such as payments). It contains general purpose functions such as querying for connected devices and what flow services are available. 

**TODO We should probably hide this API altogether from clients and proxy through via Payment Initiation API!?**

## Javadocs
[Javadocs](https://s3-eu-west-1.amazonaws.com/pos-flow-docs/javadocs/latest/flow-api/index.html)

## Getting started

> Get started with the API

```java

  // You must check that the processing service is installed, and if not, show message to merchant to contact support
  if (!FlowApi.isProcessingServiceInstalled(context)) {
       // Show error message and exit
   }
   FlowClient flowClient = FlowApi.getFlowClient(context);
```

# FlowClient functions

* [Querying for devices](#querying-for-devices)
* [Querying for flow services](#querying-for-flow-services)
* [Process requests](#process-requests)
* [Subscribe to event stream](#subscribe-to-event-stream)

## Querying for devices

In a multi-device (sometimes referred to as integrated) scenario, it is possible for the client to specify which device it wants to target for the request. This is useful when there are multiple customer facing devices and you want the request directed to the device the customer is closest to. You can get the id from the `Device` object and then set that in the `Request` model, presumably from the merchant making a choice via device name.

```java
flowClient.getDevices().subscribe(new Consumer<List<Device>>() {
     @Override
     public void accept(List<Device> devices) throws Exception {
         // Parse list     
     }
});

```

## Querying for flow services

You can query for all the flow services installed on this and any connected devices. This will return a `FlowServices` model which contains a list of all the flow services, and allows you to query them as a whole or individually.

```java
flowClient.getFlowServices().subscribe(new Consumer<FlowServices>() {
     @Override
     public void accept(FlowServices flowServices) throws Exception {
         // Parse data
     }
});

```

## Process requests

You can send off generic requests (`Request`) for processing via this API. These requests are identified via a request type which in turn defines what request data can and should be set. Equally, the `Response` you will get back contains generic data as defined by the request type. Please see [Reference values](reference-values) for more information.

```java
Request request = new Request("type");
request.addAdditionalData("dataKey", "dataValue");
flowClient.processRequest(request).subscribe(new Consumer<Response>() {
     @Override
     public void accept(Response response) throws Exception {
         // Parse response
     }
});

```

## Subscribing to event stream

You can subscribe to a general event stream to receive notifications when the system state has changed in some way. Examples can be that a new device was added, a payment or flow service was added or removed, etc. The different types of events are defined in the `Event` object. The `Event` contains the type and a generic data field that will represent the entity that has changed in JSON format. As an example, if a device was added, it would be a `Device` model serialised to JSON, which you can then deserialise via `Device.fromJson(json)` and inspect the model.

```java
flowClient.subscribeToEventStream().subscribe(new Consumer<Event>() {
    @Override
    public void accept(Event event) throws Exception {
        // Check event     
    }
});
```
