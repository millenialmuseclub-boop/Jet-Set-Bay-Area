import type { CapacitorConfig } from '@capacitor/cli'

// Separate app from Jet Set LatAm (com.jetsetlatam.app): its own bundle id,
// name and web build. No over-the-air updater yet; that can be added once
// the App Store listing exists.
const config: CapacitorConfig = {
  appId: 'com.jetsetbayarea.app',
  appName: 'Jet Set Bay Area',
  webDir: 'dist',
  backgroundColor: '#f3f0e8',
  ios: { contentInset: 'never' },
  plugins: {
    StatusBar: { style: 'LIGHT', overlaysWebView: false },
  },
}

export default config
