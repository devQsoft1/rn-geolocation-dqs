import RnGeolocationDqs from './NativeRnGeolocationDqs';

export function multiply(a: number, b: number): number {
  return RnGeolocationDqs.multiply(a, b);
}

export function addNumbers(a: number, b: number): number {
  return RnGeolocationDqs.add(a, b);
}

export async function getCurrentLocation(): Promise<{
  latitude: number;
  longitude: number;
}> {
  return await RnGeolocationDqs.getCurrentLocation();
}
