import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { LoginService } from './login.service';

export const meuhttpInterceptor: HttpInterceptorFn = (request, next) => {

  let router = inject(Router);

  
  const loginService = inject(LoginService);
 const token = loginService.getToken();

  
  if (token) {
    request = request.clone({
      setHeaders: { Authorization: 'Bearer ' + token },
    });
  }

  return next(request).pipe(
    catchError((err: any) => {

      if (err instanceof HttpErrorResponse) {

        if (err.status === 401 || err.status === 403) {
          console.warn('Não autorizado - redirecionando');

          loginService.removerToken(); 
          router.navigate(['/login']);
        } else {
          console.error('HTTP error:', err);
        }

      } else {
        console.error('Erro desconhecido:', err);
      }

      return throwError(() => err);
    })
  );
};