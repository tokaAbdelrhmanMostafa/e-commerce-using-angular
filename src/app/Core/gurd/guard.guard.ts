import { CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth/auth.service';
import { inject } from '@angular/core';
import { Router } from 'express';

export const guardGuard: CanActivateFn = (route, state) => {
 let auth = inject(AuthService);
  let router = inject(Router);

  if (auth.gettokenandUserData() !== null) {
    return true;
  }

  router.navigate(['login']);
  return false;
};