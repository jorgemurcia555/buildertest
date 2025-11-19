import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { signal } from '@angular/core';

// Global loading state
export const globalLoading = signal(false);

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  // URLs que no deben mostrar loading
  const skipLoadingUrls = ['/api/auth/refresh'];
  
  if (skipLoadingUrls.some(url => req.url.includes(url))) {
    return next(req);
  }

  globalLoading.set(true);

  return next(req).pipe(
    finalize(() => {
      globalLoading.set(false);
    })
  );
};

