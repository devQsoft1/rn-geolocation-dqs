// import RnGeolocationDqs from './NativeRnGeolocationDqs';

// export function multiply(a: number, b: number): number {
//   return RnGeolocationDqs.multiply(a, b);
// }

// index.ts
// export function multiply(a: number, b: number): number {
//   return a * b;
// }

// import { NativeModules } from 'react-native';

// const { RNGeolocationDqs } = NativeModules;

// type Location = {
//   latitude: number;
//   longitude: number;
//   accuracy?: number;
//   timestamp?: number;
// };

// export function getCurrentLocation(): Promise<Location> {
//   return RNGeolocationDqs.getCurrentLocation();
// }

import { NativeModules } from 'react-native';

const { RNGeolocationDqs } = NativeModules;

export function getCurrentLocation() {
  return RNGeolocationDqs.getCurrentLocation();
}
