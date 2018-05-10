The POS Flow API and its dependencies provide a few useful utilities that can help you develop applications for POS Flow.

# RxMessenger

[RxMessenger](https://github.com/Aevi-UK/android-rxmessenger) is a library that provides an RxJava interface around communication between Android services and other components such as activities.

This library is a core part of the POS Flow implementation and is used for all communications between the various applications that form the flow.

The main class that may be of interest to clients is the `ObservableActivityHelper`, which provides a mechanism to start an activity and subscribe to a response from it. In addition, it allows the client to listen to lifecycle events from that activity and also passing messages to it. The activity in question must adhere to the interface for this for it to work.

This is very useful for the flow and payment services to launch an activity to interact with the merchant and/or customer, and then send the response back to via the service.

This is illustrated in the POS Flow Samples, but for a pure illustration of its use, have a look at the RxMessenger sample.
- [Service sample](https://github.com/Aevi-UK/android-rxmessenger/blob/develop/SampleApp/src/main/java/com/aevi/android/rxmessenger/sample/SampleService.java)
- [Activity sample](https://github.com/Aevi-UK/android-rxmessenger/blob/develop/SampleApp/src/main/java/com/aevi/android/rxmessenger/sample/SampleActivity.java)

# JSON Utils

[JsonUtils](https://github.com/Aevi-UK/json-utils) is a useful companion to RxMessenger and can be used to easily serialise and deserialise models to and from JSON. JSON is an excellent language and platform agnostic way to pass data between components. POS Flow uses JSON exclusively to represent data, configurations, etc.

The main use case for POS Flow applications here is to use the `Jsonable` interface on any custom models, allowing them to easily be converted to and from JSON as part of `AdditionalData` values.