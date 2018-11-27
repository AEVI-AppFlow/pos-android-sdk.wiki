`Customer` details can be set via the `addCustomerDetails()` and they can be read via the `getCustomerDetails()` method.

See [CustomerDataKeys](https://github.com/AEVI-AppFlow/api-constants/blob/master/api-constants/src/main/java/com/aevi/sdk/flow/constants/CustomerDataKeys.java) for defined keys.

Data key | Value type | Format / Example
---------- | ---------- | ----------------
"firstName" | String | "John"
"middleNames" | String[] | ["Bob", "Dorian"]
"surname" | String | "Doe"
"phone" | String | International "+44 123 456789"
"email" | String | "john.doe@gmail.com"
"address" | String | "123 Android Boulevard"
"postcode" | String | "92060", "W1 W1A"
"city" | String | "Los Angeles"
"country" | String | "Puerto Rico"