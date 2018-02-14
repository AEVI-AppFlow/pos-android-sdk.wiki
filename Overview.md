# Overview

Before you get started with development, it is important that you understand the different APIs that exist and what their purpose is.

The SDK consists of three separate APIs;
- Payment Initiation API
- Flow Service API
- Payment Service API

Before we get into the API definitions however, we need to cover some details around how it all hangs together. These APIs, and the applications they enable, form what we refer to as a "point of sale flow" or "POS flow" for short. The purpose of the overall solution is to provide merchants with flexible and powerful options for shaping their point of sale experience. This means using whatever device(s) they want, adding any value added services relevant for that merchant and connecting to any payment services of their choice to charge the customer.

Below is a _simplified_ view of how this all hangs together.

[[https://github.com/Aevi-UK/pos-flow-sdk/blob/feature/import/docs/images/overview.png|alt=overview]]

The actual flow is a bit more complex than this which is explained in more detail in the [Flow Service Documentation](Flow-Services).

### Payment Initiation API

The Payment Initiation API allows an application (typically a POS app) to initiate a payment. It also provides various functions to query the system for information.

This is the API you should be looking at if you are building a POS application.

Please see [Payment Initiation API Documentation](Payment-API) for detailed information.

### Flow Service API

The Flow Service API allows for applications to be called throughout the payment flow and provide capabilities.

This is the API you should be looking at if you are building a "value added service", such as loyalty, charity, currency conversion, receipt generation, printing, etc, etc.

Please see [Flow Service Documentation](Flow-Services) for detailed information.

### Payment Service API

The Payment Service API allows a payment service/application to process payment requests and charge an amount to the customer, normally via a payment card.

This is the API you should be looking at if you are building a payment application that can charge a customer via any supported payment method.

Please see [Payment Service Documentation](Payment-Services) for detailed information.
