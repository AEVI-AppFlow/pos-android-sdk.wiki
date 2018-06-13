## A note about schedulers

It is not required that the calls to the initiation/process methods in this API are subscribed to on any particular rx scheduler but if you do not set a scheduler specifically the call will run on the main thread. We therefore, recommend that you do use something other than the main UI thread to ensure a better UI experience. You code should follow the standard RxAndroid pattern as shown below.
 
```java
Observable.just("one", "two", "three", "four", "five")
        .subscribeOn(Schedulers.newThread())
        .observeOn(AndroidSchedulers.mainThread())
        .subscribe(/* an Observer */);
```
