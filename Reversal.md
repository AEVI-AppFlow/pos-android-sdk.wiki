Request that a previously initiated transaction is reversed. Commonly referred to as reversal or void.

A transaction is reversed by returning the previous references of a transaction, which assumes you have access to the `TransactionResponse` for that transaction from the `PaymentResponse`. 

```java
TransactionResponse responseToReverse = paymentResponse.getTransactions().get(desiredTxnIndex).getPaymentAppResponse();
if (responseToReverse != null) {
    AdditionalData references = responseToReverse.getReferences();
}

```
Note the `getPaymentAppResponse()` call, which will always return a response from the payment application, if one was generated. A payment application is not necessarily called for a transaction. There may be responses that would have come from value added flow services paying off a portion (or all) of the amounts, such as loyalty points / rewards. 

If you require additional data for your use case / scenario, please contact AEVI to discuss.

## Create Request
```java
TransactionResponse previousResponse = getPreviousResponse(); // Extract the relevant transaction from the previous PaymentResponse
Request reversalRequest = new Request("reversal");
reversalRequest.addAdditionalData(previousResponse.getReferences()); // ensure you send all references so the PA can match up to the correct transaction
```

## Create Response

```java
String transactionId = reversalRequest.getRequestData().getStringValue("transactionId");
...
Response reversalResponse = new Response(reversalRequest, <outcome>, "Outcome message");
// original transaction ID should be returned
reversalResponse.addAdditionalData("transactionId", transactionId);
// add other payment app specific transaction reference data  here
```
## Parse Response
```java
String reversedSuccessfully = reversalResponse.wasSuccessful();
```