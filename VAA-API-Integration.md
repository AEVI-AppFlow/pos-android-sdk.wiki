The *Payment Flow Service API* provides integration points for third party applications to be called and read/augment data at various stages of a flow. This page deals with how to use the API for VAAs specifically. If you are developing a payment application to process payments, please see [Implementing Payment Apps](payment-api-integration) instead.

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

The following fields are mandatory for VAAs

* Vendor
* Display name
* withCanPayAmounts() - If you provide any form of payment method or apply discounts to baskets
* withCanAdjustAmounts() - If you add amounts, like tip, fees, charity, tax, etc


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

In order to assist common types of applications, we'll cover what stages are typically relevant for these scenarios and what augmentation methods may be useful.

#### Loyalty
A loyalty application typically provides three main functions

* Applying discounts from customer use of earned loyalty points or rewards
* Assigning newly earned points/rewards to a customer
* Allowing new customers to sign up to the loyalty scheme

The first step here, applying discounts, naturally has to be done prior to the payment app performs its processing of the payment. The best candidate for this is the `POST_CARD_READING` stage, as at that time all the data to help identify the customer will be available. This can be customer data from the POS app, card token from the card reading stage, or of course the loyalty app may provide its own mechanism to identify a customer. If card tokens are not relevant, `PRE_TRANSACTION` is an equally good candidate.

For assigning points and/or signing up new customers, `POST_TRANSACTION` is the natural choice. At this stage, the outcome of the transaction is known and the payment app may have provided a card token as well as part of the `TRANSACTION_PROCESSING`.

To apply discounts, look at `PreTransactionModel` where you have two options depending on how your loyalty scheme works

* Pay off all or a portion of the requested amounts
* Apply discount to basket items

In the first case, you'd be looking at the `setAmountsPaid()` method, and in the latter case you'd be looking at `addItemsToExistingBasket()` where you would add a discount line item with a negative amount to the main basket.

#### Splitting Bills
A split bill application allows customers, typically in a restaurant/cafe setting, to split a table bill amongst them. A `Payment` will be broken down into a `Transaction` per customer, where the split application dictates the amounts / basket items for each transaction. The `Payment` will be completed once the total requested amounts have been met, or if it is cancelled.

There is a designed stage for split applications - `SPLIT`, which is called repeatedly until the `Payment` is completed. Please see [Considerations for split applications](split-considerations) for more information how to write a best practice split application.

#### Tipping
If a POS application does not provide tipping as a function, a flow service may choose to offer this separately. The `PRE_TRANSACTION` stage is the most appropriate choice for general flows, but where it is not available, `PRE_FLOW` is also an option.

To apply a tip, see the `setAdditionalAmount()` or `setAdditionalAmountAsBaseFraction()` methods in the stage models.

#### Receipts
AppFlow enables handling of receipts to be managed by a flow service rather than the payment application or POS application. This is useful for receipt services that allow customers to gather all their receipts in a single location. It is also encouraged for more traditional receipt handling (like printing), as it means integration with printers / printing APIs can be done in a single application as opposed to every POS/payment application.

Receipt handling flow services should be called in the `POST_TRANSACTION` stage, when the transaction outcome is known.

There are quite a few considerations to be made for receipt handling in AppFlow - please see [Considerations for receipt applications](receipt-considerations) for in-depth info.

#### Feedback / Ratings
There are various services available allowing acquirers/merchants to get customer feedback at the end of a transaction, typically via some rating system.

If feedback is desired _per customer_, then `POST_TRANSACTION` is the relevant stage, or if feedback is desired for the overall payment, then `POST_FLOW` is more appropriate.

#### Ads / Promotions
A flow service can provide ads and promotions that can be applied in various ways.

TODO HOW? special basket?

#### Analytics / Reporting
It is possibly for a flow service to gather and report information and statistics around transactions. As this would deal with potentially sensitive customer data, this would for the most case be special acquirer applications.

These applications can run asynchronously in the `POST_FLOW` stage, meaning that they can accept the `PaymentResponse` data, and let the flow finish whilst the service processes the data in the background. This is to ensure that such activities do not delay the flow, which would have a negative impact on the sale experience.

In addition, these types of applications would also be suitable for the `POST_GENERIC` stage for the generic flows.

### Augmenting data

* Adding/updating amounts
* Paying amounts
* 
 

### Sending response

