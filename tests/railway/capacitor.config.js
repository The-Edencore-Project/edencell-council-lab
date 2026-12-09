import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'org.edencell.railway',
  appName: 'Edencell Railway Testbed',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
