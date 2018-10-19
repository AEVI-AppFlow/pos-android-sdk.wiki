The *Payment Flow Service API* provides integration points for third party applications to be called and read/augment data at various stages of a flow. This page deals with how to use the API for VAAs specifically.

In order to develop a flow service, it is important to understand the various steps a payment goes through from initiation to completion and what data is passed between them at the various stages.

This guide will, together with JavaDocs and sample apps, provide you with a complete overview of this.

## JavaDocs

Please see [Javadocs](javadocs).

## Samples

Please see the `Flow Service Sample` for examples of value added service operations.

## Prerequisites

Please see the [Flow Stages](flow-stages) page for an overview of how the flows work and what it means for a flow application. Then read [Intro to Payment Flow Services API](payment-flow-services-api-general) for an overall introduction to the API.

## Implementation

Based on the overview above, you have hopefully decided by now what stages you want your flow app to be called in. The next step is to implement the appropriate service(s) and/or activities for those stages and expose them so that FPS can find them during application scanning.

### Adding the service info provider

In order for FPS and client applications to know what your service supports and not, you need to implement a content provider that returns relevant information about your service.

This is done by extending `BasePaymentFlowServiceInfoProvider`, as the sample code from the `Flow Service Sample` below shows

```java

public class PaymentFlowServiceInfoProvider extends BasePaymentFlowServiceInfoProvider {

    @Override
    protected PaymentFlowServiceInfo getPaymentFlowServiceInfo() {
        return new PaymentFlowServiceInfoBuilder()
                .withVendor("AEVI")
                .withDisplayName("Flow Service Sample")
                .withCanAdjustAmounts(true)
                .withCanPayAmounts(true, PaymentMethods.LOYALTY_POINTS, PaymentMethods.GIFT_CARD, PaymentMethods.CASH)
                .withCustomRequestTypes(ShowLoyaltyPointsBalanceService.SHOW_LOYALTY_POINTS_REQUEST)
                .build(getContext());
    }
}

```

This then needs to be exposed in the application manifest.

```xml
        <provider
            android:name=".PaymentFlowServiceInfoProvider"
            android:authorities="<your authority>"
            android:exported="true">
            <intent-filter>
                <action android:name="com.aevi.sdk.flow.action.PROVIDE_SERVICE_INFO"/>
            </intent-filter>
        </provider>
```

### VAA use cases
The following payment stages, as described in the general API intro, are relevant for VAAs

- `PRE_FLOW`
- `SPLIT`
- `PRE_TRANSACTION`
- `POST_CARD_READING`
- `POST_TRANSACTION`
- `POST_FLOW`

In addition, if your application will be defining custom request types, you will need to handle the `GENERIC` stage.

If you are interested in getting called after another application has handled a generic request, like `tokenisation`, you would be looking at `POST_GENERIC`.

In order to assist common types of applications, we'll cover what stages are typically relevant for these scenarios.

#### Loyalty

#### Tipping

#### Splitting Bill

#### Receipt Handling

#### Ratings

#### Ads / Promotions

#### Analytics/Reporting

### Augmenting data

* Adding/updating amounts
* Paying amounts
* 
 

### Sending response

