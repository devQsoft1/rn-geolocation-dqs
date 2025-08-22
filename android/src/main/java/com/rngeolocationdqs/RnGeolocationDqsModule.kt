package com.rngeolocationdqs

import android.annotation.SuppressLint
import android.content.Context
import android.location.Location
import android.location.LocationManager
import com.facebook.react.bridge.*

class RnGeolocationDqsModule(private val reactCtx: ReactApplicationContext) :
  ReactContextBaseJavaModule(reactCtx) {

  companion object {
    const val NAME = "RNGeolocationDqs"
  }

  override fun getName() = NAME

  @SuppressLint("MissingPermission")
  @ReactMethod
  fun getCurrentLocation(promise: Promise) {
    try {
      val lm = reactCtx.getSystemService(Context.LOCATION_SERVICE) as LocationManager
      val providers = listOf(
        LocationManager.GPS_PROVIDER,
        LocationManager.NETWORK_PROVIDER,
        LocationManager.PASSIVE_PROVIDER
      )

      var best: Location? = null
      for (p in providers) {
        val loc = try { lm.getLastKnownLocation(p) } catch (_: SecurityException) { null }
        if (loc != null && (best == null || loc.accuracy < best!!.accuracy)) {
          best = loc
        }
      }

      if (best != null) {
        val map = Arguments.createMap().apply {
          putDouble("latitude", best.latitude)
          putDouble("longitude", best.longitude)
          putDouble("accuracy", best.accuracy.toDouble())
          putDouble("timestamp", best.time.toDouble())
        }
        promise.resolve(map)
      } else {
        promise.reject("NO_LOCATION", "No cached location found")
      }
    } catch (e: Exception) {
      promise.reject("ERROR", e)
    }
  }
}
