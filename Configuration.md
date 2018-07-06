The Flow Processing Service (FPS) must be configured to handle a request and make it "flow" through a number of stages calling other applications at specified times. The stages and the applications that are called are completely configurable either automatically via a configuration file or setup manually by the user (merchant).

Each request sent to the FPS includes a type parameter. This parameter is used to determine which "flow" is selected for the request which then determines the stages the request will move through. The configuration of the flow stages and application called for a request is known as a Flow Configuration.

At each stage of the flow zero or many flow applications can be called. The applications that are called and the order in which they are called is defined in the Flow Configuration. The flow configuration is maintained locally as a file and can be manually adjusted at any time by the user. Adding and removing flow applications or ordering them as required.

## Flow Configuration

The flow configuration defines the stages that a request will run through and the number of flow applications that can be called at each stage. Each stage consists of a `name` and a `flowAppType`. The `flowAppType` defines one of four options:
* ***NONE*** - no flow apps should be called at this stage it is purely internal to the FPS
* ***SINGLE_SELECT*** - a single flow application will be called at this stage but it is specifically chosen from a list by the operator. The list of apps to select from will either be defined in the flow config OR the operator will be shown a list of all flow apps of the correct type to select from. (NB: if a single application is defined at this stage in the flow config then it will be selected automatically)
* ***SINGLE*** - a single flow application can be called at this stage. The flow app must be defined in the flow configuration. If no application is defined in the flow configuration for this stage then nothing will be called.
* ***MULTIPLE*** - any number of flow applications can be called at this stage. They will be called sequentially according to the order defined in the flow configuration. If no flow applications are in the flow configuration for this stage then nothing will be called.

Each stage of the flow can also define an inner-flow. This is a flow that should be called at the defined stage, effectively it is a loop within the outer-flow. It behaves in exactly the same way as the outer flow and provides the ability to call an inner-flow as many times as required. In the example of a `sale` request the inner-flow is used to handle a single payment transaction within an overall split transaction e.g. dividing the bill at a restaurant.

The default `sale` configuration is shown as JSON below.

```json

{
  "stages": [
    {
      "flowAppType": "SINGLE",
      "name": "PRE_FLOW"
    },
    {
      "flowAppType": "SINGLE",
      "innerFlow": {
        "stages": [
          {
            "flowAppType": "MULTIPLE",
            "name": "PRE_TRANSACTION"
          },
          {
            "flowAppType": "SINGLE_SELECT",
            "name": "PAYMENT_CARD_READING"
          },
          {
            "flowAppType": "MULTIPLE",
            "name": "POST_CARD_READING"
          },
          {
            "flowAppType": "SINGLE_SELECT",
            "name": "TRANSACTION_PROCESSING"
          },
          {
            "flowAppType": "MULTIPLE",
            "name": "POST_TRANSACTION"
          }
        ],
        "type": "transaction"
      },
      "name": "SPLIT"
    },
    {
      "flowAppType": "SINGLE",
      "name": "POST_FLOW"
    }
  ],
  "type": "sale"
}

```
> Payment application stages are normally given the type of SINGLE or SINGLE_SELECT.

## Configuring applications in the flow

The flow configuration also optionally defines the actual/installed flow applications that should be called for a request type. When this is configured the configuration contains a list of applications for each of the stages defined.

An example flow configuration is shown below. This configuration adds a single application to the `SPLIT` stage of a sale flow. In this case the application added is an application called "Part Pay" that is capable of splitting a transaction according to basket items passed in a request.

```json

{
  "stages": [
    {
      "flowAppType": "SINGLE",
      "name": "PRE_FLOW"
    },
    {
      "name": "SPLIT",
      "flowAppType": "SINGLE",
      "flowApps": [
        {
          "id": "com.aevi.sdk.fps.test.full"
        }
      ],
      "innerFlow": {
        "stages": [
          {
            "flowAppType": "MULTIPLE",
            "name": "PRE_TRANSACTION"
          },
          {
            "flowAppType": "SINGLE_SELECT",
            "name": "PAYMENT_CARD_READING"
          },
          {
            "flowAppType": "MULTIPLE",
            "name": "POST_CARD_READING"
          },
          {
            "flowAppType": "SINGLE_SELECT",
            "name": "TRANSACTION_PROCESSING"
          },
          {
            "flowAppType": "MULTIPLE",
            "name": "POST_TRANSACTION"
          }
        ],
        "type": "transaction"
      }
    },
    {
      "flowAppType": "SINGLE",
      "name": "POST_FLOW"
    }
  ],
  "type": "sale"
}
```

The example above shows only a single application to be called for a stage, however, a flow configuration can optionally contain any number of flow applications according to the rules defined by the `flowAppType` for the stage. For example SPLIT is usually defined as having a `flowAppType` of `SINGLE`. Therefore, only a single flow application can be defined in the flow configuration at that stage. For a `MULTIPLE` `flowAppType` any number of flow applications can be defined as a list in the order they are to be called.

The example below shows another more complex example of a flow config.

```json
{
  "type": "sale",
  "stages": [
    {
      "flowAppType": "SINGLE",
      "name": "PRE_FLOW",
      "flowApps": [
        {
          "id": "com.aevi.sdk.fps.test.full"
        }
      ]
    },
    {
      "name": "SPLIT",
      "flowAppType": "SINGLE",
      "flowApps": [
        {
          "id": "com.aevi.sdk.fps.test.full"
        }
      ],
      "innerFlow": {
        "stages": [
          {
            "flowAppType": "MULTIPLE",
            "name": "PRE_TRANSACTION",
            "flowApps": [
              {
                "id": "com.aevi.sdk.fps.test.full"
              }
            ]
          },
          {
            "flowAppType": "SINGLE_SELECT",
            "name": "PAYMENT_CARD_READING"
          },
          {
            "flowAppType": "MULTIPLE",
            "name": "POST_CARD_READING",
            "flowApps": [
              {
                "id": "com.aevi.sdk.fps.test.full"
              }
            ]
          },
          {
            "flowAppType": "SINGLE_SELECT",
            "name": "TRANSACTION_PROCESSING"
          },
          {
            "flowAppType": "MULTIPLE",
            "name": "POST_TRANSACTION",
            "flowApps": [
              {
                "id": "com.aevi.sdk.fps.test.full"
              }
            ]
          }
        ],
        "type": "transaction"
      }
    },
    {
      "flowAppType": "SINGLE",
      "name": "POST_FLOW",
      "flowApps": [
        {
          "id": "com.aevi.sdk.fps.test.full"
        }
      ]
    }
  ]
}
```