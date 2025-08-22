import { Injectable } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
} from '@angular/router';
import { UrlConstants, UrlUserConstants } from '../../constants/url.constants';
import { TokenStorageService } from '../common/token-storage.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(
    private router: Router,
    private tokenService: TokenStorageService
  ) {}

  canActivate(
    activateRoute: ActivatedRouteSnapshot,
    routerState: RouterStateSnapshot
  ): boolean {
    var loggedInUser = this.tokenService.getUser();
    if (loggedInUser) {
      var listPermission = JSON.parse(loggedInUser.permissions);
      if (
        loggedInUser.roles.includes("Admin") &&
        listPermission != null &&
        listPermission != ''
      )
        return true;
      else if (loggedInUser.roles.includes("User")) {
        this.router.navigate([UrlUserConstants.HOME]);
        return false;
      } 
      else {
        this.router.navigate([UrlConstants.ACCESS_DENIED], {
          queryParams: {
            returnUrl: routerState.url,
          },
        });
        return false;
      }
    } else {
      this.router.navigate([UrlConstants.LOGIN], {
        queryParams: {
          returnUrl: routerState.url,
        },
      });
      return false;
    }
  }
}
