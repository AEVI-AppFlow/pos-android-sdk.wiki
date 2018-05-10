# Payment Services

Payment services are responsible for processing the payment and determining the outcome of it, whether via payment cards or some other mechanism such as cryptocurrencies.

There can be more than one payment service installed on a device, offering different payment support or simply connected to different acquirers / payment gateways.

When a payment request (via Payment Initiation API) is received by FPS, the request details will be used to filter what payment services can handle this particular request. As an example, if the request has specified GBP as the currency, and one of the payment services only supports EUR, than that payment service is not a candidate to process this payment and will be filtered out.

Once the filtering has completed, the system will automatically progress with any single payment service that is left. If however there is still more than one option, the merchant and/or customer will be presented with a selection UI on the device to choose which payment service to use.

A POS application can also specify what payment service should handle the request by setting its id in the payment request. If that payment service is eligible to handle the request, it will be routed straight to that. If it is not eligible, an error will be returned.

## External payment system support

This implementation supports the concept of _payment adapters_, which means that payment services developed against other APIs could be used to handle requests from this Payment API.

As an example, POS Flow requests can be converted to Square register requests via a _Square payment adapter_, which means that a payment service that allows taking payments via Square register is a possibility.

Note that an adapter is in fact a _payment service_ that acts as a proxy to another system rather than handling the request itself. Typically, it would be translating the requests and responses between the API representations and proxying these onto the payment system, whether it is an Android application on the device, or a web service, etc.

## Payment card reading

POS Flow supports the concept of a payment card reading stage, that is separate from the transaction processing step. This would allow flow applications to act based on card data and _potentially_ augment the transaction before the processing step. The main use case is around identifying a customer via card token for loyalty purposes and similar scenarios but there are also augmentation use cases such as currency conversion, etc that would impact the final processing.

This step is optional and does come with a fair bit of complexity for a payment service. It is not even necessarily possible on all payment devices, depending on how they handle EMV sessions etc.

For magstripe (still common in the US), this is fairly trivial as once the tracks have been read, any interaction with the card is done.

For contact (chip), it is technically possible to stop after EMV application selection and then resume the session at the transaction processing stage, _provided_ that the payment device (APIs, hardware, kernels, etc) allow for a long timeout for the session.

For contactless, the session is generally over and the outcome from the kernel is delivered in one step. There are some exceptions where the session is stopped after PPSE (such as for Carte Bancaire in France), but for the most case, it is a one step process.

Whether or not the separate reading can be supported for any given payment service / acquirer is up to the developers of that payment service to determine.
