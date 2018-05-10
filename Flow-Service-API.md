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

## Implementation

Based on the overview above, you have hopefully decided by now what stages you want your flow app to be called in. The next step is to implement the appropriate service(s) for those stages and expose them so that FPS can find them during application scanning.

### Adding the info provider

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
            android:authorities="<your_custom_authority>"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.pos.flow.action.FlowServiceInfoProvider"/>
            </intent-filter>
        </provider>
```

### Adding the services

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

You might wonder what `launchActivity()` is. This is a convenience mechanism provided by POS Flow via RxMessenger (see [here](api-utilities)) that makes it easy to start an activity to handle a request and to pass back the response.

This is then exposed in the manifest as follows

```xml
        <service
            android:name=".service.SplitService"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.pos.flow.action.SPLIT_SERVICE"/>
            </intent-filter>
        </service>
```

Depending on what service you are exposing, you will need to add the appropriate intent filter in the manifest.

| Service | Intent Action |
| ------- | ------------- |
| PreFlow | com.aevi.sdk.pos.flow.action.PRE_FLOW_SERVICE |
| Split | com.aevi.sdk.pos.flow.action.SPLIT_SERVICE |
| PrePayment | com.aevi.sdk.pos.flow.action.PRE_PAYMENT_SERVICE |
| PostPayment | com.aevi.sdk.pos.flow.action.POST_PAYMENT_SERVICE |
| PostFlow | com.aevi.sdk.pos.flow.action.POST_FLOW_SERVICE |

#### Pre Payment
The pre payment service is unique in that it maps to two stages - pre-transaction and post-card-reading.

This is due to the fact that these two stages deal with the exact same input and output models, and in many cases, identical data.

The payment card reading step is optional for payment apps to support, meaning there is no guarantee that card data will be available in post-card-reading.

However, most applications that want to get called pre payment would fit into the post-card-reading stage rather than pre-transaction, as at that stage all the information is available to the application to identify customer, etc.

The main use case for pre-transaction will be applications that perform changes that impact the payment card reading in some way. For EMV transactions, this can be currency, amount, etc.

The way a pre-payment service can define what stage(s) it wants to be called for is via meta-data as below.

```xml
            <meta-data
                android:name="pre-transaction"
                android:value="false"/>
            <meta-data
                android:name="post-card-reading"
                android:value="true"/>
```

At least one of these have to be set to true for the service to be valid. Both can be set to true, in which case your application will get called for both stages. This is rarely useful and most likely not what you want.

### Bespoke request handling

In addition to being called as part of a payment flow, your application can also handle any form of bespoke/custom/generic request that applications can initiate via the client APIs.

The possibilities are endless here. There is one example in the samples where the initiation sample calls into the flow service sample to show loyalty point balance.

These kind of requests do not have any flow associated with them - it is a simple request/response mechanism from one app to another (via FPS).

Below is the example from the samples

```java
public class GenericRequestService extends BaseRequestService {

    public static final String SHOW_LOYALTY_POINTS_REQUEST = "showLoyaltyPointsBalance";

    @Override
    protected void processRequest(String clientMessageId, Request request) {
        if (request.getRequestType().equals(SHOW_LOYALTY_POINTS_REQUEST)) {
            launchActivity(LoyaltyBalanceActivity.class, clientMessageId, request);
        } else {
            finishWithResponse(clientMessageId, new Response(request, false, "Unsupported request type"));
        }
    }

    @Override
    protected void finish(String clientMessageId) {

    }
}
```

Which then is defined in the manifest as

```xml
        <service
            android:name=".service.GenericRequestService"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.pos.flow.action.PROCESS_REQUEST"/>
            </intent-filter>
        </service>
```

Note that the only way FPS can map a specific request type to your service is for your `FlowServiceInfoProvider` to pass back the relevant request types via the `withSupportedRequestTypes()` call.