import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { map, take } from 'rxjs/operators';

export const noAuthGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.getAuthState().pipe(
    take(1),
    map((authState) => {
      if (authState.isAuthenticated) {
        // Si ya está autenticado, redirigir a la lista de canciones
        router.navigate(['/songs/list']);
        return false;
      } else {
        // Si no está autenticado, permitir acceso a login/register
        return true;
      }
    })
  );
};
