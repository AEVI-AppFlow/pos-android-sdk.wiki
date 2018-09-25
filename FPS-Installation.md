
The Flow Processing Service (FPS) is AEVIs implementation supporting this POS Flow API. In order to test and develop a flow service or payment service application for POS flow this application should be installed.

A binary instance of FPS ready for use on your developer device can be downloaded here:

[Flow Processing Service v1.0.0](downloads/flow-processing-service-releaseObfuscated-1.0.0.apk)

FPS requires a configuration provider to also be installed before it will function correctly you can download this here:

[FPS Developer Config v1.0.0](downloads/fps-config-provider-default-developer-release-1.0.0.apk)

[See here for more information about the configuration provider](configuration-provider)

# Legacy support

To support legacy AEVI Public SDK (v2) payment applications no further applications are required.

However, to enable existing v2 developer applications (i.e. applications that initiate payments) an adapter should be installed. The adapter comes in two types Payment Flow Legacy Adapter (PFLA) and Payment Request Legacy Adapter (PRLA). PFLA should be used when there are v2 payment apps and PRLA should be used when there are NO v2 payment apps installed.

For new POS flow scenarios order of installation is not important, for existing v2 scenarios, please follow the installation order below:

1) v2 Payment Apps, if any
2) Install FPS
3) PFLA (when there are v2 payment apps) OR PRLA (when are NO v2 payment apps)

## Legacy downloads

[Payment Flow Legacy App v1.0.0](downloads/payment-flow-legacy-app-release-1.0.0.apk)

[Payment Request Legacy App v1.0.0](downloads/payment-request-legacy-app-release-1.0.0.apk)
