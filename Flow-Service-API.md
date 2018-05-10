The *Flow Service API* allows third party applications to be called throughout different points in the point of sale journey where they can provide value added services.

Examples of such services are split bill, loyalty, charity donations and currency conversion.

Applications providing this are commonly referred to as _VAAs_, but in the context of this API they are referred to as _flow applications_ to distinguish them from _POS applications_.

In order to develop a flow app, it is important to understand the various steps a payment goes through from initiation to completion and what data is passed between them at the various stages.

This guide will, together with JavaDocs and sample apps, provide you with a complete overview of this.

## JavaDocs

Please see [Javadocs](https://s3-eu-west-1.amazonaws.com/pos-flow-docs/javadocs/latest/flow-service-api/index.html)

## Samples

Please see the `Flow Service Sample` for extensive examples of how to use this API.

## Overview

Please see the [Flow Services](flow-services) page for an overview of how the flows work and what it means for a flow application.

## Implementing the services

There are five different base services that can be subclassed for the different stages of the payment flows.
* BasePreFlowService - For pre-flow hook. Request: `Payment`
* BaseSplitService - For split hook. Request: `SplitRequest`
* BasePrePaymentService - For pre-transaction and post-card-reading hooks. Request: `TransactionRequest`
* BasePostPaymentService - For post-transaction hook. Request: `TransactionSummary`
* BasePostFlowService - For post-flow hook. Request: `PaymentResponse`

These services all deal with different input requests as per above. All flow services will however respond with a `FlowResponse`, which provides the necessary controls to augment the transaction at any stage.
