List of POS initiation functions and how to use with AppFlow.

To check for support for these on a device, use `PaymentClient.getPaymentSettings()` and from the returned instance, `paymentSettings.isFlowTypeSupported(flowType)`. See each section for the definition of the flow type.

You can then get the possible flows for that flow type via `paymentSettings.getFlowNamesForType(type)`. The returned values can then be used as request type for a generic `Request`, or to be set via `paymentBuilder.withPaymentFlow(flowName)` for `Payment` initiation.

|Function|Flow type|Request type|
|--------|---------|------------|
|Sale/Purchase|sale|Payment|
|Tokenisation|tokenisation|Request|

## Sale/Purchase

## Refund

## Pre-authorisation

## Pre-authorisation completion

## Reversal/Void

## Tokenisation
