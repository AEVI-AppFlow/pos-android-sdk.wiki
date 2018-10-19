AppFlow is a fairly extensive SDK, targeting three different groups of applications. Depending on what application you are intending to develop, this page will help you navigate the documentation in the most efficient manner.

Please ensure you have read the [Introduction](home) and [Overview](overview) before progressing here.

**Important** - If you are proguarding your application, please make sure you read [Proguard advice](proguard).

These APIs make extensive use of reactive programming patterns via RxJava. If you have never used any of the Rx frameworks before, please take your time to read about it [here](https://github.com/ReactiveX/RxJava) and [here](https://github.com/ReactiveX/RxAndroid). A simple Google search will provide many other useful resources to learn how to use these tools effectively. See the samples for basic usage.

## Pre-requisites

Before developing with any applications you will need to obtain and install the latest release of the AEVI Flow Processing Service (FPS). [The instructions for this can be found here](fps-installation)

## Client/POS applications

If you are developing a POS application, you don't necessarily need to understand the details of how flow services and payment services works. The key is to understand how to initiate payments and requests, and how to deal with the responses from that.

Recommended reading, in order;
- [Technical Overview](technical-overview)
- [Payment Initiation API](payment-initiation-api)
- [Application Guidelines](application-guidelines)
- [Javadocs](javadocs)
- [Reference Values](reference-values)

If you are migrating from the AEVI v2 Simple Payment API, please see the below guides.
- [Legacy API Support](legacy-apis)
- [Legacy Conversion](legacy-conversion)

## Value added services

If you are developing a value added flow service, it is key you understand how the flows are defined, configured and executed.

Recommended reading, in order;
- [Technical Overview](technical-overview)
- [Flow Services](flow-services)
- [Flow Service API](flow-service-api)
- [Application Guidelines](application-guidelines)
- [Javadocs](javadocs)
- [Reference Values](reference-values)

In addition, it is useful, but not mandatory, to understand how the flows are configured in the first place;
- [Configuration](configuration)
- [Configuration Providers](configuration-provider)

## Payment applications

If you are developing a payment application (for processing payments), you can generally focus on the payment service steps only and not worry too much about how the flows work.

Recommended reading, in order;
- [Technical Overview](technical-overview)
- [Payment Services](payment-services)
- [Payment Service API](payment-service-api)
- [Application Guidelines](application-guidelines)
- [Javadocs](javadocs)
- [Reference Values](reference-values)
