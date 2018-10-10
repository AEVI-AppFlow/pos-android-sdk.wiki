As well as payment specific functions the PaymentClient API can be used (due to extending a generic base API) to obtain some generic information about the flow apps and devices installed.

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