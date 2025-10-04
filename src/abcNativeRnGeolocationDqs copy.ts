// import type { TurboModule } from 'react-native';
// import { TurboModuleRegistry } from 'react-native';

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

// export interface Spec extends TurboModule {
//   // Existing methods
//   multiply(a: number, b: number): Promise<number>;
//   add(a: number, b: number): Promise<number>;

//   // // New geolocation methods
//   // getCurrentPosition(options: LocationOptions): Promise<Position>;
//   // startObservingLocation(options: LocationOptions): void;
//   // stopObservingLocation(): void;
//   // requestAuthorization(): Promise<string>;
//   // checkLocationServices(): Promise<boolean>;

//   // // Event emitter methods (required for NativeEventEmitter)
//   // addListener(eventType: string): void;
//   // removeListeners(count: number): void;
// }

// export default TurboModuleRegistry.getEnforcing<Spec>('RnGeolocationDqs');
