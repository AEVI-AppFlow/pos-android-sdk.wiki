The purpose of the POS Flow solution is to provide merchants with flexible and powerful options for tailoring and shaping their point of sale experience. They can accomplish this by using whatever device(s) they want, adding any value added services relevant for that merchant and connecting to payment services of their choice to ultimately charge the customer.

POS Flow enables applications to be called at different stages of the point of sale journey. What stages exist and what applications are called is down to the _flow_ applied to that particular request. The flow applied is determined by the type of the request, such as _sale_ or _reversal_.

Below is a _simplified_ view of this solution.

<p align="center">
[[https://github.com/Aevi-UK/pos-flow-sdk/wiki/images/fps-overview.png|alt=overview]]
</p>

As you can see from this diagram, the Flow Processing Service (FPS) is the core component that handles all requests and moves them through a "flow". FPS is an application developed and maintained by AEVI; it can be installed onto any AEVI enabled device. Once installed onto a device, developers will be able to use all the APIs defined here to initiate requests and implement value added services and payment service applications. FPS is implemented as an Android service and is always running. It was created to fulfil the primary function of handling financial transactions but it is in fact generic and can be used for processing any kind of request that may need to be moved through some form of flow consisting of various applications.

FPS maps a request to a flow via the request type. Examples of request types are: sale, refund, pre-authorisation etc. These payment related types may all have a different flow. For instance, a sale may be sent through a split stage (to split the bill) but a refund probably won't be. The flows and request types that are supported by FPS are fully customisable. The production flows will usually be defined by the bank, acquirer or payment processor distributing AEVI enabled devices. AEVI provides a default set of flows.

Summary

* Each "flow" consists of a number of "stages" for each "type" of request that can be made.
* Acquirers, banks and payment processors can define any number of request "types" that can each have there own "flow"
* Each "stage" of the flow can optionally execute a number of "flow services" (could be none). These applications can be enabled or disabled by the acquirer or merchant. The merchant can configure the applications called at each stage manually or they can be setup via a configuration file in advance by the acquirer. The apps available are installed on the AEVI enabled device or installed on any other connected AEVI enabled device on the users network.
* Each "flow service" will process some data that has been sent to it and respond with its own data. The data sent between FPS and the flow service can be specific to that application but a set of common models is provided in this API to ensure interoperability between applications.

### Default Sale Flow

[[https://github.com/Aevi-UK/pos-flow-sdk/wiki/images/sale-flow.png|alt=default sale flow]]

During the processing of a sale request the FPS will move the request through a total of 8 different stages after being initiated by a VAA/POS app.
- Pre-flow : Before the "per customer flow" is initiated
- Split : Where a request may get split into multiple sub-requests, typically to split a bill across customers
- Pre-transaction : Now in the "per customer flow", before any payment service has been called
- Payment-card-reading : Optional step for a payment service to read a payment card separate to processing
- Post-card-reading : After a payment service may have read a payment card and card details may be available
- Transaction-processing : This is where the payment service will process the request and charge the customer
- Post-transaction : At this stage the "per customer flow" outcome is known and can be inspected
- Post-flow : After all "pre customer flows" are finished, we can here inspect the final response

_**NOTE:** The default sale flow is defined here as an example, however, this flow may be overridden, changed or altered by an FPS configuration._

If you are developing a VAA/POS app, you don't necessarily need to worry about these stages, but if you are developing a flow service or a payment service then these stages indicate the times at which your flow or payment service may be called. 

This is explained in more detail in the [Flow Service Documentation](Flow-Services) section.

## Applications
There are three groups of applications in POS Flow
* POS applications - the application used by the merchant to take orders and manage payments
* Flow applications - the VAAs that can be called throughout the POS journey to provide services
* Payment applications - the apps typically developed by (or on behalf of) the acquirer that transacts with the acquirer host

### POS applications

### Flow applications (VAAs)

Flow applications, also known as Value added services, are implemented by third party developers as applications that adhere to the `Flow Service API`. By implementing this API, FPS is able to assess the capabilities of the flow service and is therefore able to call it at the correct time. The services themselves can perform many different tasks that will benefit the merchant and/or customer. Typically these applications will augment a request in some way by applying a discount or converting the initial request in some way, but may also link to other third party services locally or networked. Some examples for flow services include; 
* loyalty programs
* charity donations
* split bill
* ratings
* advertising and promos
* currency conversion
* receipt printing/emailing 

The services specify that they are to be called at one or more "stages" in a flow for particular request type(s). The services themselves provide information to the FPS to indicate when they are to be called, what request types they support and various other parameters.

### Payment applications

Payment services are usually implemented by the acquiring bank or by a development of payment application specialists on behalf of the bank/processor. These applications must implement the `Payment Service API`. This API allows the FPS to assess the capabilities of the payment service(s) installed on a device and present these capabilities back to users of the Payment Initiation API.

There is no limit on the number of payment service applications that can be installed on a device although in practice it is often the case that there will be only one. If more than one payment service is installed and a request sent to the FPS is capable of being processed by more than one of the services the FPS will present a selection dialog to the user/merchant allowing them to specify which payment service to use. Developers using the Payment Initiation API can force the use of a particular payment service by specifying the payment service ID when making the initial request. The payment service IDs are available via the Payment Initiation API.

## Flow configuration

As well as different flows for each request type the FPS also maintains a "Flow Configuration" for each request type. This configuration allows a user to specify exactly which flow services are called and in what order. Flow services can be added to the "Flow Configuration" either automatically from configurations setup by the acquirer or, if enabled by the acquirer, they can be manually configured by the user/merchant.

If a flow service is added to the configuration the FPS will ensure (at flow-execute-time) that the flow service application is capable of supporting the request type. If the application is not able to support the request (for instance because it does not support the currency of the request) then the flow service application is automatically filtered from the list of applications that will be called during flow execution. If the same flow service is available on more than one device then a selection dialog will be presented to the user so they can manually select where the application is to be run.

## The SDK

This SDK consists of four separate APIs;
- `Payment Initiation API` - Provides developers with the ability to initiate financial exchanges
- `Flow API` - Provides information about general functions related to devices and the flow services installed
- `Flow Service API` - An API that should be implemented by a developer wishing to provide a flow application
- `Payment Service API` - An API that should be implemented by a developer wishing to provide a payment application (usually implemented by acquirers/banks)

### Payment Initiation API

The Payment Initiation API allows an application (typically a POS app) to initiate a payment. It also provides various functions to query the system for information about the flow services and payment services available for use.

This is the API you should be looking at if you are building a POS application.

Please see [Payment Initiation API Documentation](Payment-Initiation-API) for detailed information.

### Flow API

The `Flow API` is a general base for any form of flow driven SDK. It contains functions related to devices and flow services in general.

Please see [Flow API](flow-api) for detailed information.

### Flow Service API

The Flow Service API allows for applications to be called throughout the payment flow and provide capabilities.

This is the API you should be looking at if you are building a "value added service", such as loyalty, charity, currency conversion, receipt generation, printing, etc, etc.

Please see [Flow Service API Documentation](Flow-Services-api) for detailed information.

### Payment Service API

The Payment Service API allows a payment service/application to process payment requests and charge an amount to the customer, normally via a payment card.

This is the API you should be looking at if you are building a payment application that can charge a customer via any supported payment method.

Please see [Payment Service API Documentation](Payment-Services-api) for detailed information.
