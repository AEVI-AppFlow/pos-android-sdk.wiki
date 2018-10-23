Please make sure you have read the [Flow Stages](flow-stages) page before continuing on here.

## Defining the payment stage entry points

Depending on the needs and requirements of your application, there are different approaches to defining your entry points for your service to be called.

If your service supports multiple stages where the majority can be handled without presenting a UI, the best option is to extend `BasePaymentFlowService`, which gives you callbacks into a service for each stage and gives you full freedom to choose how to handle that request.

If on the other hand all your request handling involves user interaction, looking at the `ActivityProxyService` to delegate straight to your activities might be a better option.

Before we look at these two options, we need to cover _stage models_, which are the models your service will be working with to read and augment data for any given stage.

### Stage models
As each stage of the flow deals typically with different input and output data, there generally is one stage model defined per stage. The one exception is for PRE_TRANSACTION and POST_CARD_READING, where they do in fact share the same data and same rules, meaning they also share model.

All the stage models provide a similar set of functions,

* Initialise from a service context
* Initialise from an activity context
* Get the request (input data) for this stage
* A number of augmentation functions
* A method to send the response
* Start an activity to handle the request (from a service context)

In addition, the stage models sets up some interaction points with the API behind the scenes to reduce the amount of boilerplate required for app developers.

Further down you can find a table which outlines what intent actions and stage models to use for each stage.

### Extending BasePaymentFlowService
The `BasePaymentFlowService`, contains a method per stage that a subclass can override to handle that particular stage.

An example of such a method is,
```
protected void onPreFlow(PreFlowModel model) {}
```

Here is an example of an implementation of this from the `Payment Service Sample`. It illustrates how some stages can be delegated to activities, and others to be handled from the service context itself.

```
public class PaymentService extends BasePaymentFlowService {

    @Override
    protected void onPaymentCardReading(CardReadingModel model) {
        model.processInActivity(PaymentCardReadingActivity.class);
    }

    @Override
    protected void onTransactionProcessing(TransactionProcessingModel model) {
        model.processInActivity(TransactionProcessingActivity.class);
    }

    @Override
    protected void onGeneric(GenericStageModel model) {
        GenericStageHandler.handleGenericRequest(model);
    }

    @Override
    protected void onFinish(String clientMessageId) {
        finishLaunchedActivity(clientMessageId);
        finishWithNoResponse(clientMessageId);
    }
}
```

This is defined in the manifest as follow,

```xml
        <service
            android:name=".service.PaymentService"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.flow.action.PROCESS_GENERIC"/>
                <action android:name="com.aevi.sdk.flow.action.READ_PAYMENT_CARD"/>
                <action android:name="com.aevi.sdk.flow.action.PROCESS_TRANSACTION"/>
            </intent-filter>
        </service>
```


### Using ActivityProxyService
`ActivityProxyService` is a service defined in the API that can be used to proxy through any request to an activity. This is useful if all your requests handling requires user interaction, as you can avoid setting up pure boilerplate services just to start activities.

The service is defined in the manifest as follows, where you choose which stages you want to handle via the intent actions. The example below is set up for PRE_FLOW only.

```xml
        <service
            android:name="com.aevi.sdk.pos.flow.service.ActivityProxyService"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.flow.action.PROCESS_PRE_FLOW"/>
            </intent-filter>
        </service>
```

You then need to define an activity for each stage you want the requests proxied to, as per below for PRE_FLOW. Pay attention to the intent action.
```
        <activity
            android:name=".ui.PreFlowActivity"
            android:excludeFromRecents="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.flow.action.PROCESS_PRE_FLOW_IN_ACTIVITY"/>
            </intent-filter>
        </activity>
```    

The way the `ActivityProxyService` looks up what activity to delegate to is via the stage name. It will build the intent action as follows,
`intentAction = "com.aevi.sdk.flow.action.PROCESS_" + stageName + "_IN_ACTIVITY"`.


## Defining the generic stage entry points

In addition to being called for payment flows, your application can also handle what we refer to as _generic_ requests that applications can initiate via the client APIs. These generic requests may be of well-defined types like _tokenisation_, or be custom for a particular app or group of apps. There is one such example in the samples where the initiation sample calls into the flow service sample to show loyalty point balance.

There are only two possible stages for generic

* `GENERIC`
* `POST_GENERIC`

`GENERIC` is the main stage that _processes_ the request and generates a response, whereas `POST_GENERIC` is similar to the payment `POST_FLOW` in that it is mainly to observe the outcome of the flow, typically for analytics/reporting purposes.

As for payment stages, the generic stages can also be handled via the `BasePaymentFlowService` and `ActivityProxyService`. Please see that section for details on those approaches.

In addition, for generic stages, there are also specific base classes (due to the fact that generic requests are part of the AppFlow _base APIs_ and not unique to the POS implementation of AppFlow).

See `BaseGenericService` and `BasePostGenericService` for base classes specifically for these stages. These are demonstrated via the samples as well.

## Stages summary

| Stage | Intent Action | Stage model |
| ------- | ------------- | ---------- |
| `PRE_FLOW` | `com.aevi.sdk.flow.action.PROCESS_PRE_FLOW` | `PreFlowModel`|
| `SPLIT` | `com.aevi.sdk.flow.action.PROCESS_SPLIT` | `SplitModel` |
| `PRE_TRANSACTION` | `com.aevi.sdk.flow.action.PROCESS_PRE_TRANSACTION` | `PreTransactionModel`|
| `POST_CARD_READING` | `com.aevi.sdk.flow.action.PROCESS_POST_CARD_READING` | `PreTransactionModel`|
| `POST_TRANSACTION` | `com.aevi.sdk.flow.action.PROCESS_POST_TRANSACTION` | `PostTransactionModel`|
| `POST_FLOW` | `com.aevi.sdk.flow.action.PROCESS_POST_FLOW` | `PostFlowModel`|
| `GENERIC` | `com.aevi.sdk.flow.action.PROCESS_GENERIC` | `GenericModel`|
| `POST_GENERIC` | `com.aevi.sdk.flow.action.PROCESS_POST_GENERIC` | `PostGenericModel`|

## Undoing your augmentation

Due to the nature of services getting called in sequence, where an outcome is determined somewhere in the middle, it is possible that a flow will be cancelled, declined or otherwise aborted before it is successfully completed. This means that any action you performed at a stage early in the flow, like using a customers loyalty points for a purchase, is now invalid.

To mitigate this and allow a flow service to undo previously made changes, AppFlow supports _response listeners_, which is a separate entry point into your application to which a `PaymentResponse` or `Response` is passed so that your application can review the outcome.

See [Flow Response Listeners](flow-response-listeners) for more information.

## Service lifecycle
blarp