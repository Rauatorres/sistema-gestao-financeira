import { inject } from '@angular/core';
import { CanActivateChildFn, RedirectCommand, Router } from '@angular/router';
import { Auth } from '../api/auth';

export const isUsuarioLogadoGuard: CanActivateChildFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.token == undefined || auth.token == '') {
    alert('Usuário não logado');
    return router.parseUrl('/');
  }

  return true;
};
