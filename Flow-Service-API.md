The *Flow Service API* allows third party applications to be called throughout different points in the point of sale journey where they can provide value added services.

Examples of such services are split bill, loyalty, charity donations and currency conversion.

Applications providing this are commonly referred to as _VAAs_, but in the context of this API they are referred to as _flow applications_ to distinguish them from _POS applications_.

In order to develop a flow app, it is important to understand the various steps a payment goes through from initiation to completion and what data is passed between them at the various stages.

This guide will, together with JavaDocs and sample apps, provide you with a complete overview of this.

## JavaDocs

Please see [Javadocs](https://s3-eu-west-1.amazonaws.com/pos-flow-docs/javadocs/latest/flow-service-api/index.html)

## Samples

Please see the `Flow Service Sample` for extensive examples of how to use this API.

## Overview

Please see the [Flow Services](flow-services) page for an overview of how the flows work and what it means for a flow application.

## Implementing the services

There are five different base services that can be subclassed for the different stages of the payment flows.
* BasePreFlowService - For pre-flow hook. Request: `Payment`
* BaseSplitService - For split hook. Request: `SplitRequest`
* BasePrePaymentService - For pre-transaction and post-card-reading hooks. Request: `TransactionRequest`
* BasePostPaymentService - For post-transaction hook. Request: `TransactionSummary`
* BasePostFlowService - For post-flow hook. Request: `PaymentResponse`

These services all deal with different input requests as per above. All flow services will however respond with a `FlowResponse`, which provides the necessary controls to augment the transaction at any stage.

Here is an example of an implementation of a split service. Please see the `Flow Service Sample` for a complete example of all services.

```java
public class SplitService extends BaseSplitService {

    @Override
    protected void processRequest(String clientMessageId, SplitRequest splitRequest) {
        launchActivity(SplitActivity.class, clientMessageId, splitRequest);
    }

    @Override
    protected void finish(String clientMessageId) {
        finishLaunchedActivity(clientMessageId);
        finishWithNoResponse(clientMessageId);
    }
}
```

### Exposing services in the manifest

```xml
        <provider
            android:name=".FlowServiceInfoProvider"
            android:authorities="com.aevi.sdk.pos.flow.sample.provider"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.pos.flow.action.FlowServiceInfoProvider"/>
            </intent-filter>
        </provider>

        <service
            android:name=".service.GenericRequestService"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.pos.flow.action.PROCESS_REQUEST"/>
            </intent-filter>
        </service>

        <service
            android:name=".service.SplitService"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.pos.flow.action.SPLIT_SERVICE"/>
            </intent-filter>
        </service>
        <service
            android:name=".service.PrePaymentService"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.pos.flow.action.PRE_PAYMENT_SERVICE"/>
            </intent-filter>
            <meta-data
                android:name="pre-transaction"
                android:value="false"/>
            <meta-data
                android:name="post-card-reading"
                android:value="true"/>
        </service>
        <service
            android:name=".service.PostPaymentService"
            android:enabled="false"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.pos.flow.action.POST_PAYMENT_SERVICE"/>
            </intent-filter>
        </service>
        <service
            android:name=".service.PreFlowService"
            android:enabled="false"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.pos.flow.action.PRE_FLOW_SERVICE"/>
            </intent-filter>
        </service>
        <service
            android:name=".service.PostFlowService"
            android:enabled="false"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.pos.flow.action.POST_FLOW_SERVICE"/>
            </intent-filter>
        </service>
```
