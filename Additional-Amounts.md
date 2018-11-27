When creating or augmenting a request, it is possible to add amounts additional to the base amount. Typical examples of such amounts are tip, tax, fees, etc. Below are some defined identifiers for various types of amounts to help applications know what is what.

See [AmountIdentifiers](https://github.com/AEVI-AppFlow/api-constants/blob/master/api-constants/src/main/java/com/aevi/sdk/flow/constants/AmountIdentifiers.java) for defined values.

Amount identifier | Description
---------------- | -----------
"tip" | Tip amount
"cashback" | Cashback/cashout amount
"surcharge" | Surcharge fee
"tax" | Tax
"charityDonation" | Donation to a charity