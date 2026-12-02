import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const myToken: string | null = localStorage.getItem("token");
  const router: Router = inject(Router);
  if(!myToken) {
    console.log("No token provided");
    router.navigate([""]);
    return false;
  }
  return true;
};
