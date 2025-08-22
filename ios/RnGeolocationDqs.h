// #import <RNGeolocationDqsSpec/RNGeolocationDqsSpec.h>

// @interface RNGeolocationDqs : NSObject <NativeRNGeolocationDqsSpec>

// @end

#import <React/RCTBridgeModule.h>
#import <CoreLocation/CoreLocation.h>

@interface RNGeolocationDqs : NSObject <RCTBridgeModule, CLLocationManagerDelegate>
@end
