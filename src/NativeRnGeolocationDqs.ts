import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  multiply(a: number, b: number): number;
  add(a: number, b: number): number;

  getCurrentLocation(): Promise<{
    latitude: number;
    longitude: number;
  }>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('RnGeolocationDqs');
// const Native = TurboModuleRegistry.get<Spec>('RnGeolocationDqs');
// console.log('Native Module:', Native);
// export default Native;
