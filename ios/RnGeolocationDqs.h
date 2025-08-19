// #import <RnGeolocationDqsSpec/RnGeolocationDqsSpec.h>

// @interface RnGeolocationDqs : NSObject <NativeRnGeolocationDqsSpec>

// @end

#import <React/RCTBridgeModule.h>
#import <CoreLocation/CoreLocation.h>

@interface RnGeolocationDqs : NSObject <RCTBridgeModule, CLLocationManagerDelegate>
@end
