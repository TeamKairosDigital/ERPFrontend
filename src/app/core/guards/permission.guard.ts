import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({ providedIn: 'root' })
export class PermissionGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree {
    if (!this.auth.isLoggedIn) {
      return this.router.parseUrl('/auth/login');
    }
    const ctx = this.auth.getUserContext();
    const requiredRoles = route.data['roles'] as string[] | undefined;
    const requiredClaims = route.data['claims'] as string[] | undefined;

    if (requiredRoles && !requiredRoles.some(r => ctx.roles.includes(r))) {
      return this.router.parseUrl('/dashboard');
    }
    if (requiredClaims && !requiredClaims.every(c => ctx.claims.includes(c))) {
      return this.router.parseUrl('/dashboard');
    }
    return true;
  }
}
