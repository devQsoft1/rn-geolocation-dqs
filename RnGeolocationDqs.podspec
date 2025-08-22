require "json"

package = JSON.parse(File.read(File.join(__dir__, "package.json")))

Pod::Spec.new do |s|
  s.name         = "RNGeolocationDqs"
  s.version      = package["version"]
  s.summary      = package["description"]
  s.homepage     = package["homepage"]
  s.license      = package["license"]
  s.authors      = package["author"]

  s.platforms    = { :ios => min_ios_version_supported }
  s.source       = { :git => "https://github.com/devQsoft1/rn-geolocation-dqs.git.git", :tag => "#{s.version}" }

  s.source_files = "ios/**/*.{h,m,mm,cpp}"
  s.private_header_files = "ios/**/*.h"


  install_modules_dependencies(s)
end

# require "json"

# package = JSON.parse(File.read(File.join(__dir__, "package.json")))

# Pod::Spec.new do |s|
#   s.name         = "RNGeolocationDqs"
#   s.version      = package["version"]
#   s.summary      = package["description"]
#   s.homepage     = package["homepage"]
#   s.license      = package["license"]
#   s.authors      = { package["author"] => package["author"] }

#   s.platforms    = { :ios => "12.0" }
#   s.source       = { :path => "." }

#   s.source_files = "ios/**/*.{h,m,mm,cpp}"
#   s.requires_arc = true
# end

