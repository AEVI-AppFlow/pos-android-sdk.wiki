Card details may be set by payment application in either the `PAYMENT_CARD_READING` stage (if supported) or in the `TRANSACTION_PROCESSING` stage.

See [CardDataKeys](https://github.com/AEVI-AppFlow/api-constants/blob/master/api-constants/src/main/java/com/aevi/sdk/flow/constants/CardDataKeys.java) for the keys.

Key | Value type | Format / Example
---------- | ---------- | ----------------
"network" | String | See [CardNetworks](https://github.com/AEVI-AppFlow/api-constants/blob/master/api-constants/src/main/java/com/aevi/sdk/flow/constants/CardNetworks.java)
"entryMethod" | String | See [CardEntryMethods](https://github.com/AEVI-AppFlow/api-constants/blob/master/api-constants/src/main/java/com/aevi/sdk/flow/constants/CardEntryMethods.java)
"authorisationMethod" | String | See [CardAuthorisationMethods](https://github.com/AEVI-AppFlow/api-constants/blob/master/api-constants/src/main/java/com/aevi/sdk/flow/constants/CardAuthorisationMethods.java)
"accountType" | String | See [AccountTypes](https://github.com/AEVI-AppFlow/api-constants/blob/master/api-constants/src/main/java/com/aevi/sdk/flow/constants/AccountTypes.java)
"aid" | String | "A0000000031010"
"serviceCode" | String | As per ISO 7813
"cvv" | String | "123"
"languages" | String[] | ISO 639-1 ["en", "sv"]