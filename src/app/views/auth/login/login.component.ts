import { Component, OnDestroy, OnInit } from '@angular/core';
import {
  FormsModule,
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  AdminApiAuthApiClient,
  AdminApiRoleAdminApiClient,
  AdminApiUserAdminApiClient,
  AuthenticatedResult,
  LoginRequest,
} from '../../../services/admin-api.service.generated';
import { Subject, takeUntil } from 'rxjs';
import { AlertService } from '../../../services/common/alert.service';
import { UrlConstants, UrlUserConstants } from '../../../constants/url.constants';
import { TokenStorageService } from '../../../services/common/token-storage.service';
import { NgIf } from '@angular/common';
import { BroadcastService } from '../../../services/common/boardcast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
    NgIf
  ],
  providers: [AlertService],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit, OnDestroy {
  loginForm: FormGroup;

  private ngUnsubscribe = new Subject<void>();
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authApiClient: AdminApiAuthApiClient,
    private alertService: AlertService,
    private router: Router,
    private userService :AdminApiUserAdminApiClient,
    private roleService :AdminApiRoleAdminApiClient,
    private tokenSerivce: TokenStorageService,
    private broadCastService: BroadcastService
  ) {
    this.loginForm = this.fb.group({
      userName: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  ngOnInit(): void {
    this.broadCastService.httpError.asObservable().subscribe(values => {
      this.loading = false;
    });
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe.next();
    this.ngUnsubscribe.complete();
  }

  login() {
    this.loading = true;
    var request: LoginRequest = new LoginRequest({
      userName: this.loginForm.controls['userName'].value,
      password: this.loginForm.controls['password'].value,
    });

    this.authApiClient.login(request)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res: AuthenticatedResult) => {
          //Save token and refresh token to localstorage
          this.tokenSerivce.saveToken(res.token);
          this.tokenSerivce.saveRefreshToken(res.refreshToken);
          this.tokenSerivce.saveUser(res);
          
          //Redirect to dashboard
          this.userService.getRoleByUserName(request.userName)
          .pipe(take(1)) // Lấy giá trị đầu tiên rồi tự động unsubscribe
          .subscribe((role: string) => {
            if (role === 'Admin') {
              this.router.navigate([UrlConstants.HOME]);
            } else {
              this.router.navigate([UrlUserConstants.HOME]);
            }
          });
        },
        error: (error: any) => {
          this.alertService.showError('Đăng nhập không thành công.');
          this.loading = false;
        },
      });
  }
}
function take(arg0: number): import("rxjs").OperatorFunction<void, unknown> {
  throw new Error('Function not implemented.');
}

