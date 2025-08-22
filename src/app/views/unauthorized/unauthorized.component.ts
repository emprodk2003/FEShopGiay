import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-unauthorized',
  standalone: true,
  template: `
    <div class="unauthorized-container">
      <h1>401 - Unauthorized</h1>
      <p>Bạn không có quyền truy cập vào trang này.</p>
      <button (click)="goToLogin()">Đăng nhập</button>
      <button (click)="goToHome()">Quay lại trang chủ</button>
    </div>
  `,
  styles: [`
    .unauthorized-container {
      text-align: center;
      margin-top: 50px;
    }
    h1 {
      font-size: 3rem;
      color: red;
    }
    p {
      font-size: 1.5rem;
      margin: 20px 0;
    }
    button {
      margin: 10px;
      padding: 10px 20px;
      font-size: 1.2rem;
      cursor: pointer;
    }
  `]
})
export class UnauthorizedComponent {

  constructor(private router: Router) {}

  goToLogin() {
    // Chuyển hướng tới trang đăng nhập
    this.router.navigate(['/login']);
  }

  goToHome() {
    // Chuyển hướng về trang chủ
    this.router.navigate(['/']);
  }
}
