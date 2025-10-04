// // import { NativeEventEmitter } from 'react-native';
// import RnGeolocationDqs from './NativeRnGeolocationDqs';

// // Create event emitter for location events
// // We need to cast to any to bypass TypeScript checking since our module
// // doesn't perfectly match the expected NativeModule interface
// // const eventEmitter = new NativeEventEmitter(RnGeolocationDqs as any);

// // Define interfaces for type safety
// export interface Coordinates {
//   latitude: number;
//   longitude: number;
//   altitude: number | null;
//   accuracy: number;
//   altitudeAccuracy: number | null;
//   heading: number | null;
//   speed: number | null;
// }

// export interface Position {
//   coords: Coordinates;
//   timestamp: number;
// }

// export interface LocationOptions {
//   enableHighAccuracy?: boolean;
//   timeout?: number;
//   maximumAge?: number;
//   distanceFilter?: number;
// }

// // Existing math functions
// export function multiply(a: number, b: number): Promise<number> {
//   return RnGeolocationDqs.multiply(a, b);
// }

// export function addNumbers(a: number, b: number): Promise<number> {
//   return RnGeolocationDqs.add(a, b);
// }

// // // New geolocation functions
// // export function getCurrentPosition(
// //   options: LocationOptions = {}
// // ): Promise<Position> {
// //   return RnGeolocationDqs.getCurrentPosition(options);
// // }

// // export function startObservingLocation(options: LocationOptions = {}): void {
// //   return RnGeolocationDqs.startObservingLocation(options);
// // }

// // export function stopObservingLocation(): void {
// //   return RnGeolocationDqs.stopObservingLocation();
// // }

// // export function requestAuthorization(): Promise<string> {
// //   return RnGeolocationDqs.requestAuthorization();
// // }

// // export function checkLocationServices(): Promise<boolean> {
// //   return RnGeolocationDqs.checkLocationServices();
// // }

// // // Event listeners
// // export function addLocationListener(callback: (position: Position) => void) {
// //   return eventEmitter.addListener('onLocationChange', callback);
// // }

// // export function addErrorListener(callback: (error: any) => void) {
// //   return eventEmitter.addListener('onLocationError', callback);
// // }
