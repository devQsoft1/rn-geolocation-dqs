import { Text, View, StyleSheet } from 'react-native';
import { multiply, addNumbers } from 'rn-geolocation-dqs';

const result = multiply(3, 7);
const addResult = addNumbers(5, 3);

export default function App() {
  return (
    <View style={styles.container}>
      <Text>multiplication: {result}</Text>
      <Text>addition: {addResult}</Text>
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
