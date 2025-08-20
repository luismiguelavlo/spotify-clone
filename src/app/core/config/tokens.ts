import { InjectionToken } from '@angular/core';

export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL');
export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG');

export interface AppConfig {
  apiUrl: string;
  appName: string;
  version: string;
  environment: 'development' | 'production' | 'staging';
  features: {
    auth: boolean;
    dashboard: boolean;
    music: boolean;
  };
  pagination: {
    defaultPageSize: number;
    maxPageSize: number;
  };
  timeouts: {
    api: number;
    auth: number;
  };
}

export const DEFAULT_APP_CONFIG: AppConfig = {
  apiUrl: 'https://api.spotifyclone.com',
  appName: 'Spotify Clone',
  version: '1.0.0',
  environment: 'development',
  features: {
    auth: true,
    dashboard: true,
    music: true,
  },
  pagination: {
    defaultPageSize: 10,
    maxPageSize: 100,
  },
  timeouts: {
    api: 30000,
    auth: 5000,
  },
};
