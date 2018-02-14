# Introduction

AEVI (https://www.aevi.com) works with merchant acquirers to provide merchants with maximum flexibility with regards to payment devices, value added services and payment solutions.

This page describes the AEVI <name> that allows developers to build applications for merchants to use as part of the point of sale journey.

For those of you who have existing integrations with AEVI v2 Payment API to initiate payments on a device, please see [Legacy API support](legacy-api.html) for compatibility and migration.

It is important to note that this is **not** an API for payment applications to interact with card readers, EMV kernels, etc for payment processing.

### Terminology

- POS : Point of Sale
- VAA : Value Added Application (3rd party application)
- VAS : Value Added Service (3rd party application, typically backed by an online service)
- ...

# Overview

The <name> consists of three API groups;
- Payment Initiation API
- Flow Service API
- Payment Service API

### Payment Initiation API

The Payment Initiation API allows an application (typically a POS app) to query the system and services for details and initiate a new payment.

Please see [Payment Initiation API Documentation](payment-initiation-api.html) for detailed information.

### Flow Service API

The Flow Service API allows for applications to be called throughout the payment flow and provide capabilities.

Please see [Flow Service Documentation](flow-services.html) for detailed information.

### Payment Service API

The Payment Service API allows a payment service/application to process payment requests and charge an amount to the customer, normally via a payment card.

Please see [Payment Service Documentation](payment-services.html) for detailed information.

## Visualisation

Below is a _simplified_ view of how this all hangs together.

![alt text](images/overview.png "Overview")

The actual payment flow is a bit more complex than this which is explained in more detail in the [Flow Service Documentation](flow-services.html).

