# Overview

Before you get started with development, it is important that you understand the different APIs that exist and what their purpose is.

The SDK consists of four separate APIs;
- `Payment Initiation API` - Provides developers with the ability to initiate financial exchanges
- `Flow API` - Provides information about general functions related to devices and the flow services installed
- `Flow Service API` - An API that should be implemented by a developer wishing to provide a flow application
- `Payment Service API` - An API that should be implemented by a developer wishing to provide a payment application (usually implemented by acquirers/banks)

**TODO this should probably be a detailed overview here of how it all works.**

These APIs, and the applications they enable, form a "point of sale flow" or "POS flow". The purpose of the solution is to provide merchants with flexible and powerful options for tailoring and shaping their point of sale experience. They can accomplish this by using whatever device(s) they want, adding any value added services relevant for that merchant and connecting to payment services of their choice to ultimately charge the customer.

Below is a _simplified_ view of this solution.

[[https://github.com/Aevi-UK/pos-flow-sdk/blob/feature/import/docs/images/overview.png|alt=overview]]

There are a total of 8 different flow stages that a request goes through after being initiated by a VAA/POS app.
- Pre-flow : Before the "per customer flow" is initiated
- Split : Where a request may get split into multiple sub-requests, typically to split a bill across customers
- Pre-transaction : Now in the "per customer flow", before any payment service has been called
- Payment-card-reading : Optional step for a payment service to read a payment card separate to processing
- Post-card-reading : After a payment service may have read a payment card and card details may be available
- Transaction-processing : This is where the payment service will process the request and charge the customer
- Post-transaction : At this stage the "per customer flow" outcome is known and can be inspected
- Post-flow : After all "pre customer flows" are finished, we can here inspect the final response

If you are developing a VAA/POS app, you don't necessarily care about these stages, but if you are developing a flow service or a payment service these details matter.

This is all explained in more detail in the [Flow Service Documentation](Flow-Services).

Let's look at the the different APIs.

### Flow API

The `Flow API` is not part of the POS Flow SDK itself, but rather a general base for any form of flow driven SDK. It contains functions related to devices and flow services in general.

TODO link to something.

### Payment Initiation API

The Payment Initiation API allows an application (typically a POS app) to initiate a payment. It also provides various functions to query the system for information.

This is the API you should be looking at if you are building a POS application.

Please see [Payment Initiation API Documentation](Payment-Initiation-API) for detailed information.

### Flow Service API

The Flow Service API allows for applications to be called throughout the payment flow and provide capabilities.

This is the API you should be looking at if you are building a "value added service", such as loyalty, charity, currency conversion, receipt generation, printing, etc, etc.

Please see [Flow Service Documentation](Flow-Services) for detailed information.

### Payment Service API

The Payment Service API allows a payment service/application to process payment requests and charge an amount to the customer, normally via a payment card.

This is the API you should be looking at if you are building a payment application that can charge a customer via any supported payment method.

Please see [Payment Service Documentation](Payment-Services) for detailed information.
