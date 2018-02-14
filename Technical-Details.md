## Technical details

### API philosophy

These APIs have been designed with maximum flexibility in mind to ensure that we don't restrict what your applications and payment services can do. That is the reason why many of the constant values are String based and the reference values exist only in this documentation. This is so that the API covers many possible use cases as possible and does not limit what can be done.

### Data representations

It should be noted that although the APIs define POJOs for client apps to use, all data is represented as JSON. The POJOs are serialised to JSON whenever it is passed across any IPC barriers and the system itself is mainly concerned with JSON structures.

### Languages

The APIs are primarily Java based, but as the underlying representation is JSON there is no real language restriction from a system point of view.

Kotlin is implicitly supported due to its interoperability with Java.

Javascript will be supported.

Other languages (compatible with the JVM) can be supported but may require a translation layer on the client side.

### Technologies

These APIs make extensive use of reactive (Rx) based principles. Therefore in the case of the Java API it makes heavy use of the RxJava library.

To read more about Rx principles and the RxJava library itself see [the documentation here](https://github.com/ReactiveX/RxJava). For the remainder of this documentation it is assumed that the reader is familiar with asynchronous and event-based programming using observable streams.

The APIs are heavily focused around And