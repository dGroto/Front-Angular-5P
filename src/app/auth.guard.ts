import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from './auth/login.service';
import Swal from 'sweetalert2';

export const authGuard: CanActivateFn = (route, state) => {
  const loginService = inject(LoginService);
  const router = inject(Router);

  const expectedRole = route.data['role'];

  const token = loginService.getToken();

 const isBrowser = typeof window !== 'undefined';

  // Não logado
  if (!token) {
    if (isBrowser) {
      Swal.fire({
        icon: 'error',
        title: 'Acesso negado',
        text: 'Você precisa estar logado para acessar esta página.'
      });
      
    router.navigate(['/login']);
    }
    return false;
  }

  // Verifica ROLE
  if (expectedRole && !loginService.hasRole(expectedRole)) {
    if (isBrowser) {
      Swal.fire({
        icon: 'error',
        title: 'Acesso negado',
        text: 'Você não possui permissão para acessar esta página.'
      });
        loginService.removerToken();
    router.navigate(['/login']);
    }
    return false;
  }
  return true;

};
