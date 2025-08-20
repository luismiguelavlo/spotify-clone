import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { authInterceptor } from './interceptors/auth.interceptor';
import { errorInterceptor } from './interceptors/error.interceptor';
import { APP_CONFIG, DEFAULT_APP_CONFIG } from './config/tokens';

export const coreProviders = [
  provideHttpClient(withInterceptors([authInterceptor, errorInterceptor])),
  provideRouter([]), // Las rutas se configurarán en app.routes.ts
  {
    provide: APP_CONFIG,
    useValue: DEFAULT_APP_CONFIG,
  },
];
