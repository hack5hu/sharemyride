# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# Add any project specific keep options here:

# SoLoader
-keep class com.facebook.soloader.** { *; }
-keepclassmembers class com.facebook.soloader.** { *; }

# React Native & JNI / Cxx Feature Flags
-keep class com.facebook.react.** { *; }
-keep class com.facebook.jni.** { *; }
-keepclassmembers class com.facebook.react.** { *; }
-keepclassmembers class com.facebook.jni.** { *; }
-keep class com.facebook.react.internal.featureflags.** { *; }
-keepclassmembers class com.facebook.react.internal.featureflags.** { *; }

# Razorpay Checkout SDK
-keepattributes *Annotation*
-dontwarn com.razorpay.**
-keep class com.razorpay.** { *; }
-optimizations !method/inlining/
-keepclasseswithmembers class * {
  public void onPayment*(...);
}

# PdfBox Android (optional JP2 decoder referenced by react-native-html-to-pdf)
-dontwarn com.gemalto.jp2.**
