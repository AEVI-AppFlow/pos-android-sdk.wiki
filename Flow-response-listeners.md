As of AppFlow v2 a client or flow service can choose to listen to the result of a flow.

This can be done in a client application by extending and implementing one of the response listener services. Currently two base listener services are defined:

* BaseResponseListenerService - to listen for `Response` objects resulting from a initial `Request`
* BasePaymentResponseListenerService - to listen for `PaymentResponse` objects resulting from a `Payment` request

Your application should extend one of the above classes and implement the single method `notifyResponse` as shown in the example below.

```java
public class PaymentResponseListenerService extends BasePaymentResponseListenerService {

    private static final String TAG = PaymentResponseListenerService.class.getSimpleName();

    @Override
    protected void notifyResponse(PaymentResponse paymentResponse) {
        Log.d(TAG, "Got response in payment response listener: " + paymentResponse.toJson());
    }
}
```
The service(s) should be registered in your manifest as normal and should include the correct intent filter as shown below.

```xml

        <service
            android:name=".PaymentResponseListenerService"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.flow.action.PAYMENT_RESPONSE"/>
            </intent-filter>
        </service>

        <service
            android:name=".ResponseListenerService"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.flow.action.RESPONSE"/>
            </intent-filter>
        </service>
```


The `notifyResponse` method will be called at the end of a flow with the resulting `PaymentResponse` or `Response` object for the flow. A client will only be notified of responses that it initiated. Or in the case of a flow service the service will be notified only for requests that were passed to it during the flow.
