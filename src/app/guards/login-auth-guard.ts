import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const loginAuthGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  //chay moi truong browser
  if (!isPlatformBrowser(platformId)) {
    return true;
  }
  //trang thai login
  if (sessionStorage.getItem('email')) {
    return router.createUrlTree(['/admin']);
  } else {
    return true;
  }
};
