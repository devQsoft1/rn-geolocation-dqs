// #import "RNGeolocationDqs.h"

// @implementation RNGeolocationDqs
// RCT_EXPORT_MODULE()

// - (NSNumber *)multiply:(double)a b:(double)b {
//     NSNumber *result = @(a * b);

//     return result;
// }

// - (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
//     (const facebook::react::ObjCTurboModule::InitParams &)params
// {
//     return std::make_shared<facebook::react::NativeRNGeolocationDqsSpecJSI>(params);
// }

// @end


#import "RNGeolocationDqs.h"

@interface RNGeolocationDqs ()
@property (nonatomic, strong) CLLocationManager *locationManager;
@property (nonatomic, copy) RCTPromiseResolveBlock resolver;
@property (nonatomic, copy) RCTPromiseRejectBlock rejecter;
@end

@implementation RNGeolocationDqs

RCT_EXPORT_MODULE(RNGeolocationDqs);


RCT_REMAP_METHOD(getCurrentLocation,
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
  self.resolver = resolve;
  self.rejecter = reject;

  dispatch_async(dispatch_get_main_queue(), ^{
    self.locationManager = [[CLLocationManager alloc] init];
    self.locationManager.delegate = self;
    [self.locationManager requestWhenInUseAuthorization];
    [self.locationManager requestLocation];
  });
}

- (void)locationManager:(CLLocationManager *)manager didUpdateLocations:(NSArray<CLLocation *> *)locations {
  CLLocation *loc = [locations lastObject];
  if (loc && self.resolver) {
    self.resolver(@{
      @"latitude": @(loc.coordinate.latitude),
      @"longitude": @(loc.coordinate.longitude),
      @"accuracy": @(loc.horizontalAccuracy),
      @"timestamp": @([loc.timestamp timeIntervalSince1970] * 1000)
    });
  } else if (self.rejecter) {
    self.rejecter(@"NO_LOCATION", @"No location available", nil);
  }
  [self cleanup];
}

- (void)locationManager:(CLLocationManager *)manager didFailWithError:(NSError *)error {
  if (self.rejecter) {
    self.rejecter(@"NO_LOCATION", error.localizedDescription, error);
  }
  [self cleanup];
}

- (void)cleanup {
  self.locationManager.delegate = nil;
  self.locationManager = nil;
  self.resolver = nil;
  self.rejecter = nil;
}

+ (BOOL)requiresMainQueueSetup {
  return YES;
}

@end
