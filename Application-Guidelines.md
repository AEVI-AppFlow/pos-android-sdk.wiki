TO CONSIDER - for "resume" to be a useful feature, a guideline should be that flow apps should not send any response back to FPS in stopped state - what about destroyed? (user presses back)
# Application guidelines

Due to the service-based architecture, any activities called throughout the flow are all created in separate *tasks*. See https://developer.android.com/guide/components/activities/tasks-and-back-stack.html for more info on tasks.

This means there is no way of leaving a transaction and coming back to later,

In order to make the payment flow as reliable as possible for the merchant, you as the application developer must adhere to certain guidelines detailed below.

### Manifest flags

All activities that are launched inside the payment flow must set these flags.
- noHistory=true
- excludeFromRecents=true

This will ensure the activities leave no trace once they are finished.

### Handling onStop / onDestroy

If your activity is destroyed, you must always ensure that you pass back a response.
TODO

### Back and home buttons

It is up to you how to handle the system back and home buttons, but we recommend that you

### Starting your activity

When you receive a request to your service that subclasses the API base service, you will need to launch an activity in most cases to interact with the merchant or customer.

### Handling time outs

If your application does not respond within the time out limit, your service will receive a call to the `finish` method.

At this point, you **must** send an apppropriate response and finish any activity running. The


- Finish requests
- onStop / onDestroy
- Immersive mode / pinning
- Manifest flags - noHistory, excludeFromRecents
- Using support lib
