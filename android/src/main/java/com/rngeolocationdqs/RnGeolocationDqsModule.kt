package com.rngeolocationdqs

import android.annotation.SuppressLint
import android.content.Context
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.module.annotations.ReactModule
import com.google.android.gms.location.FusedLocationProviderClient
import com.google.android.gms.location.LocationServices


@ReactModule(name = RnGeolocationDqsModule.NAME)
class RnGeolocationDqsModule(reactContext: ReactApplicationContext) :
  NativeRnGeolocationDqsSpec(reactContext) {


  private val fusedLocationClient: FusedLocationProviderClient =
    LocationServices.getFusedLocationProviderClient(reactContext)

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

  // ✅ Get current location with offline fallback
  @SuppressLint("MissingPermission")
  @ReactMethod
  override fun getCurrentLocation(promise: Promise) {
    try {
      fusedLocationClient.lastLocation
        .addOnSuccessListener { location ->
          if (location != null) {
            val map = Arguments.createMap()
            map.putDouble("latitude", location.latitude)
            map.putDouble("longitude", location.longitude)

            // Save to SharedPreferences for offline use
            val prefs = reactApplicationContext.getSharedPreferences("dqs_location", Context.MODE_PRIVATE)
            prefs.edit().putString("last_location", "${location.latitude},${location.longitude}").apply()

            promise.resolve(map)
          } else {
            // Fallback to cached location
            val prefs = reactApplicationContext.getSharedPreferences("dqs_location", Context.MODE_PRIVATE)
            val last = prefs.getString("last_location", null)
            if (last != null) {
              val parts = last.split(",")
              val map = Arguments.createMap()
              map.putDouble("latitude", parts[0].toDouble())
              map.putDouble("longitude", parts[1].toDouble())
              promise.resolve(map)
            } else {
              promise.reject("LOCATION_ERROR", "No location available")
            }
          }
        }
        .addOnFailureListener { e ->
          promise.reject("LOCATION_ERROR", e.message)
        }
    } catch (e: Exception) {
      promise.reject("LOCATION_ERROR", e.message)
    }
  }

  companion object {
    const val NAME = "RnGeolocationDqs"
  }
}
