import type { ExpoConfig } from 'expo/config'

const config: ExpoConfig = {
  name: '토스트 급식',
  slug: 'toast-meal',
  scheme: 'meal',
  version: '0.1.0',
  orientation: 'default',
  userInterfaceStyle: 'automatic',
  ios: {
    bundleIdentifier: 'app.yechan.meal',
  },
  android: {
    package: 'app.yechan.meal',
  },
  plugins: ['expo-router', 'expo-status-bar', 'expo-splash-screen', 'expo-secure-store'],
  experiments: {
    typedRoutes: true,
  },
}

export default config
