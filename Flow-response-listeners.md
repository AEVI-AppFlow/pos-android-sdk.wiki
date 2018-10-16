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
                <action android:name="com.aevi.sdk.flow.action.PROCESS_PAYMENT_RESPONSE"/>
            </intent-filter>
        </service>

        <service
            android:name=".ResponseListenerService"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.flow.action.PROCESS_RESPONSE"/>
            </intent-filter>
        </service>
```


The `notifyResponse` method will be called at the end of a flow with the resulting `PaymentResponse` or `Response` object for the flow. A client will only be notified of responses that it initiated. Or in the case of a flow service the service will be notified only for requests that were passed to it during the flow.

## Use cases

These services can be used to help in your application in various ways. Predominantly they can be used to ensure your application always receives a response for your requests. If you are initiating requests from within an Activity or Service on Android it is possible that your activity or service will be destroyed by the OS while the flow is taking place. In these cases you may wish to implement a strategy to ensures that, on callback to the listener service, your activity is recreated and resumes correctly. Of course this can also apply if your application crashes having initiated a flow. Or you may simply want to ensure that having received a response via the initiate method the response is confirmed via the listening service also to maintain data integrity.

You are free to design your application any way you choose and therefore it is possible for initiation applications to rely on these services exclusively to obtain the flow responses. If this is the case then you do not need to consume the response in the initiate method. For example you can subscribe with no consumer as per the example below.

```java

Payment payment = new PaymentBuilder()
        .withPaymentFlow("sale")
        .withAmounts(new Amounts(1000, "GBP"))
        .build();
paymentClient.initiatePayment(payment).subscribe();

```