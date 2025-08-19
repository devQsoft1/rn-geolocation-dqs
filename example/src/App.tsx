import React, { useEffect, useState } from 'react';
import {
  Text,
  View,
  PermissionsAndroid,
  Platform,
  StyleSheet,
  ActivityIndicator,
  Button,
  Linking,
} from 'react-native';
import { getCurrentLocation } from 'rn-geolocation-dqs';

const App = () => {
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [hasPermission, setHasPermission] = useState<boolean>(true);

  useEffect(() => {
    fetchLocation();
  }, []);

  const fetchLocation = async () => {
    setLoading(true);
    setError(null);
    setLocation(null);

    const permissionGranted = await requestLocationPermission();
    setHasPermission(permissionGranted);
    console.log(permissionGranted);

    if (!permissionGranted) {
      setError('Permission denied. Please enable location access in settings.');
      setLoading(false);
      return;
    }

    try {
      const loc = await getCurrentLocation();
      setLocation(loc);
    } catch (err: any) {
      console.error('Error getting location:', err);

      if (
        Platform.OS === 'ios' &&
        err?.message?.includes('kCLErrorDomain') &&
        err.message.includes('1')
      ) {
        setError(
          'Location access was denied by the system or user. Please check iOS Settings.'
        );
      } else if (
        Platform.OS === 'android' &&
        err?.message?.toLowerCase().includes('location request failed')
      ) {
        setError('Location fetch failed. Make sure GPS is turned on.');
      } else {
        setError('Unknown error while fetching location.');
      }
    } finally {
      setLoading(false);
    }
  };

  const openAppSettings = () => {
    Linking.openSettings().catch(() => {
      setError('Unable to open app settings. Please do it manually.');
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Current Location</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : error ? (
        <>
          <Text style={styles.error}>{error}</Text>
          <Button
            title="Retry"
            onPress={hasPermission ? fetchLocation : openAppSettings}
          />
        </>
      ) : location ? (
        <>
          <Text>Latitude: {location.latitude}</Text>
          <Text>Longitude: {location.longitude}</Text>
        </>
      ) : (
        <>
          <Text style={styles.error}>Unknown error occurred.</Text>
          <Button
            title="Retry"
            onPress={hasPermission ? fetchLocation : openAppSettings}
          />
        </>
      )}
    </View>
  );
};

const requestLocationPermission = async (): Promise<boolean> => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'App needs access to your location.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn('Permission error:', err);
      return false;
    }
  }

  return true; // iOS permissions are handled through Info.plist
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    marginBottom: 12,
    fontWeight: 'bold',
  },
  error: {
    color: 'red',
    marginVertical: 8,
    textAlign: 'center',
  },
});

export default App;
