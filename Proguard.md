## ProGuard

If you are using proguard to obfuscate your application you will need to ensure that the AEVI classes are not included as this library makes use of JSON serialisation and deserialisation but class names. Therefore, you must ensure that the AEVI classes are not obfuscated.

This can be done simply by including the following in your ProGuard file

```text

-dontwarn com.aevi.payment**
-keep class com.aevi.payment** { *; }

-dontwarn com.aevi.printing**
-keep class com.aevi.printing** { *; }

-dontwarn com.aevi.print**
-keep class com.aevi.print** { *; }

-dontwarn com.aevi.sdk**
-keep class com.aevi.sdk** { *; }

-dontwarn com.aevi.util.json**
-keep class com.aevi.util.json** { *; }

-dontwarn com.aevi.android.rxmessenger**
-keep class com.aevi.android.rxmessenger** { *; }

```