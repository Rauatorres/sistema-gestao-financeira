import { inject } from '@angular/core';
import { CanActivateChildFn, RedirectCommand, Router } from '@angular/router';
import { Auth } from '../api/auth';
import { catchError, map, of } from 'rxjs';

export const isUsuarioLogadoGuard: CanActivateChildFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  return auth.autenticar().pipe(
    map((usuario) => {
      if (usuario) {
        return true;
      }

      return router.createUrlTree(['/']);
    }),
    catchError((error) => {
      console.log(error);

      return of(router.createUrlTree(['/']));
    }),
  );
};
