package com.rngeolocationdqs

import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.module.annotations.ReactModule

@ReactModule(name = RnGeolocationDqsModule.NAME)
class RnGeolocationDqsModule(reactContext: ReactApplicationContext) :
  NativeRnGeolocationDqsSpec(reactContext) {

  override fun getName(): String {
    return NAME
  }

  // Example method
  // See https://reactnative.dev/docs/native-modules-android
  override fun multiply(a: Double, b: Double): Double {
    return a * b
  }

  override fun add(a: Double, b: Double): Double {
    return a + b
  }

  companion object {
    const val NAME = "RnGeolocationDqs"
  }
}
