export interface Coordinates {
  latitude: number;
  longitude: number;
  altitude: number | null;
  accuracy: number;
  altitudeAccuracy: number | null;
  heading: number | null;
  speed: number | null;
}

export interface Position {
  coords: Coordinates;
  timestamp: number;
}

export interface LocationOptions {
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
  distanceFilter?: number;
}

export function multiply(a: number, b: number): number;
export function addNumbers(a: number, b: number): number;

// export function multiply(a: number, b: number): Promise<number>;
// export function addNumbers(a: number, b: number): Promise<number>;

// export function getCurrentPosition(
//   options?: LocationOptions
// ): Promise<Position>;
// export function startObservingLocation(options?: LocationOptions): void;
// export function stopObservingLocation(): void;
// export function requestAuthorization(): Promise<string>;
// export function checkLocationServices(): Promise<boolean>;

// export function addLocationListener(
//   callback: (position: Position) => void
// ): any;
// export function addErrorListener(callback: (error: any) => void): any;
