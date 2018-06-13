TO CONSIDER - for "resume" to be a useful feature, a guideline should be that flow apps should not send any response back to FPS in stopped state - what about destroyed? (user presses back)

# Application guidelines

Due to the service-based architecture, any activities called throughout the flow are all created in separate *tasks*. See https://developer.android.com/guide/components/activities/tasks-and-back-stack.html for more info on tasks.

This means there is no way of leaving a transaction "stack" and coming back to it later in a traditional Android sense.

FPS does provide certain controls to the merchant to resume/skip/cancel applications and it is important that you implement your applications in a way that plays well with these controls.

## Application lifecycle

It is up to you how to manage user interactions (back / home) and lifecycle events like `onStop()` and `onDestroy()` based on what suits your application use case best. There are however a few things to consider.

As mentioned above, FPS does give merchants the option to resume or skip an application via notification controls. This means that if the user presses back or home from your application, and you don't send back an API response due to this, your app may be restarted with the same request again if the merchant chooses to do so.

### Manifest flags

All activities that are launched inside the payment flow must set these flags.
- noHistory=true
- excludeFromRecents=true

This will ensure the activities leave no trace once they are finished, which is important for the flow.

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

### Handling time outs

If your application does not respond within the time out limit, your service will receive a call to the `finish` method.

At this point, you **must** send an apppropriate response and finish any activity running. The


- Finish requests
- onStop / onDestroy
- Immersive mode / pinning
- Manifest flags - noHistory, excludeFromRecents
- Using support lib
