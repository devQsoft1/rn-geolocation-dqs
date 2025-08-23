const path = require('path');
const { getDefaultConfig } = require('@react-native/metro-config');

const root = path.resolve(__dirname, '..');

const config = {
  ...getDefaultConfig(__dirname),
  // Add additional configuration for monorepo support
  watchFolders: [root],
  resolver: {
    ...getDefaultConfig(__dirname).resolver,
    extraNodeModules: {
      // Ensure Metro can find react-native
      'react-native': path.resolve(__dirname, 'node_modules/react-native'),
    },
  },
};

module.exports = config;
