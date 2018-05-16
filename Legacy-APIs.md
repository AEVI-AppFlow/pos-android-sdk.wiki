# AEVI v2 Payment API

AEVI has provided a "payment initiation" API referred to as the Simple Payment API for many years now. This is a simple activity-based API that allows a VAA to initiate payments against a single payment app installed on the device.

POS Flow is not a direct replacement for this API as it is much broader than that, but we definitely recommend using the new APIs for any new development.

## Existing v2 API applications

POS Flow provides full compatibility support for existing applications that are integrated with the v2 APIs. This means that a v2 VAA can still initiate payments as per before, and v2 Payment Apps
can still accept request and process payments as per before.

There are however a few gotchas;

- Split payments is not supported as the v2 APIs have no mechanism of passing back more than one transaction
- Post-card-reading flow apps will never receive card data from v2 Payment Apps
- Multiple payment services is not supported when there are v2 payment apps installed

## Legacy components

Whereas FPS itself supports calling into v2 Payment Apps, additional components are required to support the v2 VAA use cases.

There are two different "legacy handling" applications.

### Payment Request Legacy App

Payment Request Legacy App (PRLA) is required when there is no v2 Payment App on the device. This is due to how the v2 APIs are designed, where the v2 VAA calls directly into the v2 Payment App via intent.

PRLA does two things;

1. It will handle v2 Configuration request by querying FPS for available payment services, and then using a converter to map the POS Flow `PaymentServiceInfo` objects into the v2 `PaymentAppConfiguration` objects. If there is more than one payment service available, a dialog will be shown at this stage for the operator to select a payment service. That choice will then be stored and used automatically from that point forward for both configuration and payment requests.

2. It will handle v2 AeviRequest intents, convert the model to a POS Flow `Payment` or `Request` and route it to FPS via the `Payment Initiation API`.

Note that PRLA should _not_ ever be installed alongside a real v2 Payment App as it effectively implements the v2 Payment App contract and multiple v2 Payment Apps is not supported.

### Payment Flow Legacy App

Unlike PRLA, Payment Flow Legacy App (PFLA) is intended to be used when there _is_ a v2 Payment App installed.

PRLA is not involved in the v2 Configuration requests. These go straight from the v2 VAA into the v2 Payment App via intent.

PRLA will however be able to intercept requests from v2.5.1+ VAAs via a special hook added, allowing it to perform the same function as PRLA and proxy these requests through to FPS as if it were a POS Flow app itself.

## Migration

### Payment apps

For payment apps that do not wish to support the separate card reading step, the migration process is fairly straightforward.

1. Replace the activity that implements the intent action `com.aevi.payment.CONFIGURATION` with the `PaymentServiceInfoProvider`, return the relevant model and update the manifest.
2. Replace the activity that implements the intent action `com.aevi.payment.REQUEST` with the `PaymentProcessingService` and update manifest accordingly. This service handles what corresponds to the following in the v2 API: PAYMENT, MOTO_PAYMENT, REFUND, MOTO_REFUND, PRE_AUTHORISATION, COMPLETION, DEPOSIT
3. Add the `GenericRequestService` to handle what in v2 is known as REVERSAL, TOKEN and RECEIPT requests
4. You can now wire up these services to the same activity/fragment UI that were used previously for v2