const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');
const path = require('path');

const rnGeolocationPath = path.resolve(__dirname, '../..'); // adjust to your rn-geolocation-dqs root

/**
 * Metro configuration
 * https://facebook.github.io/metro/docs/configuration
 *
 * @type {import('metro-config').MetroConfig}
 */
const config = {
  watchFolders: [
    rnGeolocationPath, // include your local library so Metro can resolve it
  ],
  resolver: {
    // Exclude unnecessary folders from being watched
    blockList: [
      /node_modules\/.*\/node_modules\/react-native\/.*/, // prevent nested node_modules conflicts
    ],
  },
  maxWorkers: 2, // optional: reduce CPU usage and watchers
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
