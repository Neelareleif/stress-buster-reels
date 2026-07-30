import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.stressbuster.reels',
  appName: 'Stress Buster Reels',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
