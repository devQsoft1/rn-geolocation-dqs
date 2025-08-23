#import "RnGeolocationDqs.h"

@implementation RnGeolocationDqs
RCT_EXPORT_MODULE()

- (NSNumber *)multiply:(double)a b:(double)b {
    NSNumber *result = @(a * b);

    return result;
}

// Add the new addition function
- (NSNumber *)add:(double)a b:(double)b {
    NSNumber *result = @(a + b);
    return result;
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
    return std::make_shared<facebook::react::NativeRnGeolocationDqsSpecJSI>(params);
}

@end
