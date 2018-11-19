# AEVI AppFlow SDK

AEVI (https://www.aevi.com) works with merchant acquirers to provide merchants maximum flexibility with regards to payment devices, value added services and payment solutions.

AEVI does this via providing a `Marketplace` that allows acquirers and merchants to browse and install third party applications onto their payment devices that have been sourced from third party developers and are managed via AEVI's Device Management System. The acquirers typically build and provide one or multiple payment services/applications that go onto these devices to facilitate transaction processing.

This project describes the SDK that enables third party developers to build various types of applications that interact with merchants and customers at different stages of the point-of-sale flow.

For those of you who have existing integrations with the AEVI v2 Payment API to initiate payments on a device, please see [Legacy API support](Legacy-APIs) for information on compatibility and migration.

Please continue with the [Overview](overview) for more information.

## AppFlow Version 2

> We are currently updating these libraries to v2 to include some important new functionality and changes. Please be aware that if you are evaluating AEVI AppFlow for you application you may want to also check out the changes that are forthcoming in the next release. See the [release/v2.0.0](https://github.com/AEVI-AppFlow/pos-android-sdk/tree/release/2.0.0) branch for the relevant changes. As a client/POS application there will be very few breaking changes for v2. But as a flow service or payment service there are important new APIs to conform to. For more details see our [migration guide here](v1-to-v2-migration). Do note however that the version of FPS, the Flow Processing Service, available for download on the wiki is NOT compatible with these new APIs.


### Terminology

Below are some acronyms that will be used throughout the documentation.

- POS : Point of Sale
- VAA : Value Added Application (3rd party application)
- VAS : Value Added Service (Essentially same as VAA)
- FPS : Flow Processing Service (Implements the AppFlow APIs)
- DMS : Device Management Service
- SDK : Software Development Kit
