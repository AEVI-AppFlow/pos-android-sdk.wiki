Configurations of the Request Type Config (RTC) and flow configurations can be provided to the FPS via a configuration application. This application makes use of the AEVI config-api to provide the configurations as JSON objects.

As well as the flow configurations the application can also provide the FPS with some other general purpose configuration parameters and some basic styling attributes that can be used to match an acquirers preferences or match styling of payment applications etc.

Currently the "keys" that will be read by the FPS are:

* `requestTypeConfigs` - An array of String where each string is a JSON representation of a RTC
* `flowConfigs` - An array of Strings where each string is a JSON representation of a flow configuration
* `styleConfig` - A single String which is a JSON representation of a `ConfigStyle` object
* `fpsSettings` - A single String which is a JSON representation of an `FpsSettings` object

TODO - describe these objects in more detail here once fps-config-constants is moved into this repo

## Configuration rules

All applications given to the FPS in a Flow Configuration via a configuration provider are setup in a locked state. This means the user cannot manually remove or override them in the flow configuration UI. Locked applications are displayed in the FPS Flow Configuration UI with a lock icon next to there name in the config. Attempts to swipe or delete these applications will fail.

> NOTE: Flow applications that are present in the configuration but not yet installed will be shown in the flow configuration UI but will be presented in grey. Once installed the application will be in a colour in the configuration UI. Flow applications present in the configuration but not currently installed are simply ignored by the FPS during a transaction flow.

Locked apps can only be removed (or unlocked) by changes from a configuration application. For instance if a configuration application adds a certain flow app and then later removes it then it will be unlocked and then force removed from the flow configuration. The configuration application can also choose to remove all configurations all together (or the config application can be uninstalled). In this case the configured applications will be left as they are in all flow(s) but will all become unlocked so they can be manually adjusted.

If a stage of a RTC has the flowAppType of `SINGLE` then only a single flow application is allowed at this stage. As described above, flow configurations that are sent via external config providers cause the apps defined to be locked. Therefore, if an external config provider supplies a flow configuration with an app already defined in a `SINGLE` type stage, the app defined in this position will be locked at this stage. As the stage is `SINGLE` the app defined cannot be manually moved, overridden, deleted or replaced. This allows an acquirer (or AEVI) to define an application at a specific stage that cannot be changed (unless removed/moved from the config by the provider). _This includes the definition of applications that may not even be currently installed._

Any flow applications that are added to a flow configuration will be updated if/when the flow application itself is installed, updated or deleted via the reading of its `FlowServiceInfo`. This means that a flow application will be automatically assigned to correct stages in the flow configuration if they are changed by the flow application via an update. Uninstalling an unlocked flow application will cause it to be automatically removed from the configuration (this is ***NOT*** the case for locked flow applications, see above)


