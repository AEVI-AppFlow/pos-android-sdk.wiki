The second version of these APIs contain some breaking changes that means you will have to adapt your application if it is currently integrated with the first version.

## Manifest changes
### Payment services
Payment services, as in services that supports transaction processing, no longer needs to define the "configuration-authority" meta-data for the service that implements "com.aevi.sdk.pos.flow.action.PROCESS_PAYMENT".

### Service info provider
All services (flow and the "payment") now use the same, newly defined provider action,
com.aevi.sdk.pos.flow.action.PaymentFlowServiceInfoProvider

For payment services - you need to add this as intent-filter, and for flow services you need to change the name.
Also, following relevant changes
- new merchants model to represent merchants
- manual entry support, merchants, receipt printing are now stored as "additional info"
- there are however shortcuts in the builder for the first two above

## API distribution changes
flow-service-api + payment-service-api -> payment-flow-service-api

## 