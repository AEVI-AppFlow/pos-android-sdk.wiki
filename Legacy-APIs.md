# AEVI v2 Payment API

AEVI has provided a "payment initiation" API referred to as the Simple Payment API for many years now. This is a simple activity-based API that allows a VAA to initiate payments against a single payment app installed on the device.

The <name> is not a direct replacement for this API as it is much broader than that, but we definitely recommend using the new APIs for any new development.

## Existing v2 API applications

<name> provides full compatibility support for existing applications that are integrated with the v2 APIs. This means that a v2 VAA can still initiate payments as per before, and v2 Payment Apps
can still accept request and process payments as per before.

There are however a few gotchas;

- Split payments is not supported as the v2 APIs have no mechanism of passing back more than one transaction
- Post-card-reading flow apps will never receive card data from v2 Payment Apps

## Migration

For VAAs

For Payment Apps