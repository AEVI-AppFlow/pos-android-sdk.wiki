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

### Implementation

Based on the overview above, you have hopefully decided by now what stages you want your flow app to be called in. The next step is to implement the appropriate service(s) for those stages and expose them so that FPS can find them during application scanning.

## Adding the info provider

In order for other applications to know what your application supports and not, you need to implement a content provider that returns relevant information about your application.

This is done by extending `BaseFlowServiceInfoProvider` as per below.

```java

public class FlowServiceInfoProvider extends BaseFlowServiceInfoProvider {

    @Override
    protected FlowServiceInfo getFlowServiceInfo() {
        return new FlowServiceInfoBuilder()
                .withVendor("AEVI")
                .withDisplayName("Flow Service Sample")
                .withStages(PRE_FLOW.name(), PRE_TRANSACTION.name(), POST_FLOW.name())
                .withCapabilities("sample")
                .withCanAdjustAmounts(true)
                .withCanPayAmounts(true, PaymentMethods.LOYALTY_POINTS, PaymentMethods.GIFT_CARD, PaymentMethods.CASH)
                .withSupportedTransactionTypes(TransactionTypes.SALE)
                .withSupportedRequestTypes(FinancialRequestTypes.PAYMENT, GenericRequestService.SHOW_LOYALTY_POINTS_REQUEST)
                .build(getContext());
    }
}

```

This then needs to be exposed in the application manifest.

```xml
        <provider
            android:name=".FlowServiceInfoProvider"
            android:authorities="com.aevi.sdk.pos.flow.sample.provider"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.pos.flow.action.FlowServiceInfoProvider"/>
            </intent-filter>
        </provider>
```

## Adding the service

There are five different base services that can be subclassed for the different stages of the payment flows.
* BasePreFlowService - For the pre-flow stage
* BaseSplitService - For the split stage
* BasePrePaymentService - For pre-transaction and post-card-reading stages
* BasePostPaymentService - For the post-transaction stage
* BasePostFlowService - For the post-flow stage

These services all deal with different input request but are all required to respond with a `FlowResponse`, which provides the necessary controls to augment the transaction as suitable for any stage.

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
