Request that the current batch is closed / settled. 

If you require additional data for your use case / scenario, please contact AEVI to discuss.

## Create Request
```java
Request batchCloseRequest = new Request("batchClosure");
```

## Create Response

```java
Response batchCloseResponse = new Response(batchCloseRequest, <outcome>, "Outcome message");
```
## Parse Response
```java
String closedSuccessfully = batchCloseResponse.wasSuccessful();
```