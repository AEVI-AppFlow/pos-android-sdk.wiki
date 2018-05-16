When FPS receives a request, it will match the request data against the service info details provided by each application to ensure only eligible applications are called for that request.

If there is a single match after filtering, that application will be automatically selected. If there are more than one match, a dialog will be shown to allow the operator/merchant to select. If there are no matching applications, an error will be returned to the calling POS app.

## Payments

### Flow services

From the `Payment` request model, the following is matched against the available list of flow services;

* currency
* requiresCardToken

In addition, for each flow service, the following is checked

* The device the app runs on is connected
* The app is enabled

### Payment services

From the `Payment` request model, the following is matched against the available list of payment services;

* paymentServiceId
* requestType
* deviceId
* transactionType
* cardToken application source
* currency

In addition, for each payment service, the following is checked

* The device the app runs on is connected
* The app is enabled

## Generic requests

For the generic `Request` model, flow and payment services are treated the same way and applications are filtered by;

* targetAppId
* requestType