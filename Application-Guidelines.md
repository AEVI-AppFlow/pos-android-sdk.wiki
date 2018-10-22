# Application guidelines

This page covers some guidelines for how to implement your application to work well with AppFlow and to provide a seamless and consistent experience for the merchant.

## ProGuard
If you are using proguard to obfuscate your application you will need to ensure that the AEVI classes are not processed as AppFlow makes use of JSON serialisation and deserialisation for API models.

This can be done simply by including the following in your ProGuard file

```text

-dontwarn com.aevi.payment**
-keep class com.aevi.payment** { *; }

-dontwarn com.aevi.printing**
-keep class com.aevi.printing** { *; }

-dontwarn com.aevi.print**
-keep class com.aevi.print** { *; }

-dontwarn com.aevi.sdk**
-keep class com.aevi.sdk** { *; }

-dontwarn com.aevi.util.json**
-keep class com.aevi.util.json** { *; }

-dontwarn com.aevi.android.rxmessenger**
-keep class com.aevi.android.rxmessenger** { *; }

```

## Application lifecycle
Due to the service-based architecture, any activities called throughout the flow are all created in separate *tasks*. See https://developer.android.com/guide/components/activities/tasks-and-back-stack.html for more info on tasks.

This means there is no way of leaving a transaction "stack" and coming back to it later in a traditional Android sense.

FPS does provide certain controls to the merchant to resume/skip/cancel applications and it is important that you implement your applications in a way that plays well with these controls.

It is up to you how to manage user interactions (back / home) and lifecycle events like `onStop()` and `onDestroy()` based on what suits your application use case best. There are however a few things to consider.

As mentioned above, FPS does give merchants the option to resume or skip an application via notification controls. This means that if the user presses back or home from your application, and you don't send back an API response due to this, your app may be restarted with the same request again if the merchant chooses to do so.

If your application is performing sensitive and crucial processing of some form, it is recommended that you take the following approach;
- Override `onBackPressed()` in the activity and show a message if merchant tries to press it during this processing
- Ensure the processing itself is carried out _independent of the activity_ - i.e in a service separate from the API service (which may be created for each request). Use the activity only as a way to interact with the merchant, not to process anything important.
- For any incoming request, ensure that you sync with any ongoing processing and return the final response to the latest service request only!

If your application does not perform any form of processing but only reacts to user input, the simplest approach is to not do anything as part of being stopped or destroyed, and let your app be restarted if merchant chooses to.

### Manifest flags

All activities that are launched inside the payment flow must set these flags.
- noHistory=true
- excludeFromRecents=true
- resizeableActivity=false

This will ensure the activities leave no trace once they are finished, which is important for the flow. In addition, it stops merchants from accidentally splitting the screen into multiple activities when using the application.

### Launching activities

When you receive a request to your service that subclasses the API base service, you will need to launch an activity in most cases to interact with the merchant or customer. The API provides a useful mechanism to help you do this easily and allow the activity to send a response back without any code in your service to facilitate this.

There is a method called `launchActivity()` in the base API service, which can be called to launch an activity and set up a reactive (RxJava) stream between the activity and the service, allowing for bidirectional communication.

Below is an example what this looks like from the `SplitService` in the `FlowServiceSample`.
```
    @Override
    protected void processRequest(String clientMessageId, SplitRequest splitRequest) {
        launchActivity(SplitActivity.class, clientMessageId, splitRequest);
    }
```
The activity can then retrieve the request passed in as per below.
```
SplitRequest splitRequest = SplitRequest.fromJson(getIntent().getStringExtra(BaseApiService.ACTIVITY_REQUEST_KEY));
```
Of course what request model to use is dependent on the service being called, but as the mechanism passes JSON, it can deal with any of the API models.

Once it is time to send back a response from the activity, it can easily do so using `ObservableActivityHelper` as per below.

```
private void sendResponseAndFinish(FlowResponse response) {
        try {
            ObservableActivityHelper<FlowResponse> activityHelper = ObservableActivityHelper.getInstance(getIntent());
            activityHelper.publishResponse(response);
        } catch (NoSuchInstanceException e) {
            // Ignore
        }
        finish();
    }
```

#### Starting third party activities from your flow service
TODO - thiiis caaaan be problemaaaatic

### Handling time outs and cancellations

If your application does not respond within the time out limit or the merchant decides to skip your application or cancel the transaction, your service will receive a call to the `finish()` method.

At this point, you **must** send an appropriate response and finish any activity that has been launched.

As is the case with launching activities, the API provides a mechanism to easily manage this.

From your service `finish()` implementation, call `finishLaunchedActivity()` as per below.
```@Override
    protected void finish(String clientMessageId) {
        finishLaunchedActivity(clientMessageId);
        finishWithNoResponse(clientMessageId);
    }
```

This will send an event to your activity to finish. It is still up to your activity to handle this. To do this, it needs to register for events in its `onCreate()` method.

```
    private void registerForActivityEvents() {
        try {
            ObservableActivityHelper<?> helper = ObservableActivityHelper.getInstance(getIntent());
            helper.registerForEvents(getLifecycle()).subscribe(event -> {
                switch (event) {
                    case ActivityEvents.FINISH:
                        finish();
                        break;
                }
            });
        } catch (NoSuchInstanceException e) {
            Log.e(getClass().getSimpleName(), "No ObservableActivityHelper found - finishing activity");
            finish();
        }
    }
```
This is making use of the [Android lifecycle components](https://developer.android.com/topic/libraries/architecture/lifecycle) and no reference is kept to your activity.

You can also send any custom event to your activity from the service via the same mechanism.

### Reacting to activity lifecycle events

If you used `launchActivity()` to start your activity, you can also easily subscribe to lifecycle events from that activity simply by overriding a method as per below.

```
@Override
    protected void onActivityLifecycleEvent(Lifecycle.Event event) {
        // Handle lifecycle event
    }
```
From here, you can choose to send a response, finish the activity, etc.

