The Flow API is domain agnostic, meaning that it's not related to any particular domain (such as payments). It contains general purpose functions such as querying for connected devices and what flow services are available. 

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
* [Subscribe to event stream](#subscribe-to-event-stream)

## Querying for devices

In a multi-device (sometimes referred to as integrated) scenario, it is possible for the POS app to specify which device it wants to target. This is useful when there are multiple customer facing devices and you want the requested directed to the device the current customer is close to. You can get the id from the `Device` object and then set that in the `Request` model.

```java
flowClient.getDevices().subscribe(new Consumer<List<Device>>() {
     @Override
     public void accept(List<Device> devices) throws Exception {
         // Parse list     
     }
});

```

## Querying for flow services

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
