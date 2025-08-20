import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (request, next) => {
  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'An error occurred';

      if (error.error instanceof ErrorEvent) {
        // Error del cliente
        errorMessage = error.error.message;
      } else {
        // Error del servidor
        errorMessage =
          error.error?.message || error.message || `Error ${error.status}`;
      }

      // Aquí podrías integrar con un servicio de logging como Sentry
      console.error('API Error:', {
        url: request.url,
        method: request.method,
        status: error.status,
        message: errorMessage,
        timestamp: new Date().toISOString(),
      });

      // Aquí podrías mostrar una notificación al usuario
      // this.notificationService.showError(errorMessage);

      return throwError(() => new Error(errorMessage));
    })
  );
};
