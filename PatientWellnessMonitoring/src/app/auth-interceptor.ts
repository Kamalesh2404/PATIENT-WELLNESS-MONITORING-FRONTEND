import { HttpInterceptorFn, HttpRequest, HttpHandlerFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { Authentication } from './Services/authentication';

/**
 * This is now a function, not a class.
 */
export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  console.log("working");
  
  // 1. Inject services
  const authService = inject(Authentication);
  const router = inject(Router);
  
  // 2. Get token and check public URLs
  const token = authService.getToken();
  const publicUrls = ['/auth'];
  const isPublicUrl = publicUrls.some(url => req.url.includes(url));
  console.log(isPublicUrl);
  

  // 3. If public, skip everything
  if (isPublicUrl) {
    return next(req);
  }

  // 4. If token exists, clone the request
  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }
  console.log(authService.getToken());
  

  // 5. Pass to the next handler AND catch 401 errors
  return next(req).pipe(
    catchError(err => {
      if (err.status === 401) {
        router.navigate(['/login']);
      }
      return throwError(() => err);
    })
  );
};
