# Payment Control Service

Payment Control Service (PCS) is a service that runs on any AEVI enabled device to facilitate the payment flow.

## Payment Services

Payment services process the payment on the device in one way or another, whether via payment cards or some other mechanism.

There can be more than one payment service installed on a device, offering different payment support or simply connected to different acquirers / payment gateways.

When a payment request (via Payment API) is received by the system, the request details will be used to filter what payment services can handle this particular request. As an example, if the request has specified GBP as the currency, and one of the payment services only supports EUR, than that payment service is not a candidate to process this payment.

Once the filtering has been done, the system will automatically progress with any single payment service that is left. If however there is still more than one option, the merchant and/or customer will be presented with a selection UI on the device to choose which payment service to use.

## External payment system support

This implementation supports the concept of _payment adapters_, which means that payment services developed against other APIs could be used to handle requests from this Payment API.

As an example, AEVI Payment API requests can be converted to Square register requests via a _Square payment adapter_, which means that a payment service that allows taking payments via Square register is a possibility.

Note that an adapter is in fact a _payment service_ that acts as a proxy to another system rather than handling the request itself. Typically, it would be translating the requests and responses between the API representations and proxying these onto the payment system, whether it is an Android application on the device, or a web service, etc.

## Error handling

TODO