As outlined elsewhere in the documentation, the API models intentionally use flexible data types (Strings, etc) rather than rigid ones (such as enums). This is to avoid limitations and restrictions and to support cases where third party applications have define a private/internal API/contract for proprietary data.

This page contains a list of reference keys and values. These are not defined in the APIs themselves to ensure that the latest information can always be found online without requiring updates to APIs and apps. They are however currently part of a separate library called [api-constants](https://github.com/AEVI-AppFlow/api-constants).

Although AEVI does not force nor restrict what keys or values are used by applications, developers _should_ always look to this for commonly used values to ensure consistency with other applications.

If something you consider as common or general is missing here, please raise a ticket for it.

NOTE: This page is incomplete at this stage. We are working on finalising it for the next release (v2) of the APIs.

## Request types

Type | Description
---------------- | -----------
"payment" | A payment to initiate a transaction (via the `Payment` model)
"reversal" | A reversal (void) of a previous transaction performed via this payment service
"tokenisation" | A request to tokenise a presented card
"cashReceiptDelivery" | A request to print a receipt for a cash payment
"receiptRedelivery" | A request to reprint a receipt
"responseRedelivery" | A request to redeliver the response from a previous request
"batchClosure" | A request to close a batch of transactions (may or may not be required by the host acquirer/bank)

## Transaction types

Type | Description
---------------- | -----------
"sale" | A standard payment or sale/purchase transaction
"refund" | A refund of a previous transaction performed via this payment service
"preAuthorisation" | A request to authorise payment on a card
"preAuthComplete" | The completion of a previous request to pay on a card
"deposit" | A request to deposit money into an account

## Payment methods

Payment method | Description
---------------- | -----------
"card" | Paid via payment card
"cash" | Paid with cash
"points" | Used points from a loyalty scheme
"reward" | Used a reward or bonus obtained in a previous transaction
"cheque" | Paid with cheque
"bankTransfer" | Transferred money from bank account
"gift" | Paid using a prepaid stored-value money card
"ebt" | Paid using a Electronic Benefit Transfer (EBT) card
"paypal" | Paid via PayPal
"amazonPay" | Paid with Amazon Pay
"cryptocoin" | Paid using a crypto currency

## Card

For additionalData

Option key | Value type | Format / Example
---------- | ---------- | ----------------
"network" | String | "visa"
"entryMethod" | String | "swiped" / "inserted" / "tapped"
"accountType" | String | "savings" / "credit" etc
"aid" | String | "A0000000031010"
"serviceCode" | String | As per ISO 7813
"cvv" | String | "123"
"languages" | String[] | ISO 639-1 ["en", "sv"]
"currencyChangeAllowed" | boolean | true/false
"amountChangeAllowed" | boolean | true/false

## Token
Source | Description
---------------- | -----------
"card" | Token generated from payment card

Algorithm | Description
---------------- | -----------
"TBD" | "TBD

## Additional data

Data key | Value type | Format / Example
---------- | ---------- | ----------------
"basket" | com.aevi.payment.model.Basket | See Basket section
"customer" | TBD | See Customer section
"merchantId" | String | alpha-numeric
"cardEntryMethods" | String[] | ["chip", "magstripe", "contactless"]
"cardNetworks" | String[] | ["visa", "mastercard", "jcb"]
"accountTypes" | String[] | ["savings", "credit"]
"accessibleMode" | Boolean | Whether or not PA should cater for visual impairment - true / false


### Customer
```java
Customer customer = new Customer("12345");
customer.addCustomerDetails("firstName", "John");
customer.addToken(new Token("asd-3435-s43534", "card");
```

For customerDetails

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

### Basket
```java

  Basket basket = new Basket();
  basket.addItem(new BasketItem("2 Pineapples", new Amount(200, "GBP")));
  basket.addItem(new BasketItem("10 Pens", new Amount(200, "GBP")));
  basket.addItem(new BasketItem("1 Pineapple Apple Pen", new Amount(2000, "GBP")));

```
`Basket` data is built up of `BasketItem` entries.

Note that as this is all converted to JSON, you can extend `BasketItem`
to provide additional data if required.

## Generic requests

TODO - This will be defined for v2 release.

### 

## Payment service operating mode

If this flag is not set, you should assume that the payment service can and will accept your requests.

Payment method | Description
---------------- | -----------
TODO|TODO

## Response references

## Activity events

Your application should make use of the `ObservableActivityHelper` class to start an activity
from the service, and the activity should call `registerForEvents(Lifecycle)` on it to allow full
integration with the framework.

Here is a table of events that you may receive with associated action.

Event | Action | Causes
---------- | ---------- | ----------------
"finish" | Finish the activity | Timed out, cancellation or error
