import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { multiply, addNumbers, getCurrentLocation } from 'rn-geolocation-dqs';

const result = multiply(3, 7);
const addResult = addNumbers(5, 3);

export default function App() {
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchLocation() {
      try {
        const loc = await getCurrentLocation(); // ✅ call native module
        console.log('📍 Current Location:', loc);
        setLocation(loc);
      } catch (e: any) {
        console.log('❌ Location Error:', e);
        setError(e.message || 'Failed to get location');
      }
    }

    fetchLocation();
  }, []);

  return (
    <View style={styles.container}>
      <Text>Multiplication: {result}</Text>
      <Text>Addition: {addResult}</Text>
      {location ? (
        <Text>
          Location: {location.latitude}, {location.longitude}
        </Text>
      ) : error ? (
        <Text>Error: {error}</Text>
      ) : (
        <Text>Fetching location...</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
