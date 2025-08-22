import { Routes } from '@angular/router';
import { LayoutComponent } from './layouts/layout.component';

import { UnauthorizedComponent } from './views/unauthorized/unauthorized.component';
import { UsersComponent } from './views/users/users.component';
//import { RechargesComponent } from './components/recharges/recharges.component';
import { LoginComponent } from './views/auth/login/login.component';
//import { Page403Component } from './page403/page403.component';
//import { Page404Component } from './page404/page404.component';
//import { Page500Component } from './page500/page500.component';
import { AuthGuard } from './services/auth/auth.guard';
import { RegisterComponent } from './views/auth/register/register.component';
import { DashboardComponent } from './feuser/dashboard/dashboard.component';
import { LayoutuserComponent } from './layoutuser/layoutuser/layoutuser.component';

export const routes: Routes = [
  {
    path: 'auth',
    children: [
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
      },
      //{
      //  path: '404',
      //  component: Page404Component,
      //  data: {
      //    title: 'Page 404',
      //  },
      //},
      //{
      //  path: '403',
      //  component: Page403Component,
      //  data: {
      //    title: 'Page 403',
      //  },
      //},
      //{
      //  path: '500',
      //  component: Page500Component,
      //  data: {
      //    title: 'Page 500',
      //  },
      //},
      {
        path: 'login',
        component: LoginComponent,
        data: {
          title: 'Login Page',
        },
      },
      {
        path: 'register',
        component: RegisterComponent,
        data: {
          title: 'Register Page',
        },
      },
    ],
  },
  //{
  //  path: 'admin',
  //  component: LayoutComponent,
  //  children: [
  //    {
  //      path: 'admin-homepage',
  //      component: AdminHomepageComponent,
  //      pathMatch: 'full',
  //    },
  //    {
  //      path: 'admin-user',
  //      component: AdminUserComponent,
  //      pathMatch: 'full',
  //    },
  //  ],

  //},
  {
   path: 'user',
   component: LayoutuserComponent,
   children: [
     {
       path: 'usershomepage',
       loadComponent: () =>
        import('./feuser/dashboard/dashboard.component').then(
          (m) => m.DashboardComponent
        ),
     },
     {
      path: 'getproductbycategoryid/:id',
      loadComponent: () =>
       import('./feuser/category/category.component').then(
         (m) => m.CategoryComponent
       ),
    },
    {
      path: 'getproductinfo',
      loadComponent: () =>
       import('./feuser/productinfo/productinfo.component').then(
         (m) => m.ProductinfoComponent
       ),
    },
   ],

  },
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./views/dashboard/dashboard.component').then(
            (m) => m.DashboardComponent
          ),
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./views/dashboard/dashboard.component').then(
            (m) => m.DashboardComponent
          ),
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./views/users/users.component').then(
            (m) => m.UsersComponent
          ),
      },
      {
        path: 'categories',
        loadComponent: () =>
          import('./views/categories/categories.component').then(
            (m) => m.CategoriesComponent
          ),
        
      },
      {
        path: 'products',
        loadComponent: () =>
        import('./views/products/products.component').then(
        (m) => m.ProductsComponent
        ),
      },
      {
        path: 'colors',
        loadComponent: () =>
        import('./views/colors/colors.component').then(
        (m) => m.ColorsComponent
        ),
      },
      {
        path: 'orders',
        loadComponent: () =>
        import('./views/orders/orders.component').then(
        (m) => m.OrdersComponent
        ),
      },
      {
        path: 'orderbuyer',
        loadComponent: () =>
        import('./views/orderbuyer/orderbuyer.component').then(
        (m) => m.OrderbuyerComponent
        ),
      },
     
     
     
    ],
   
    canActivate: [AuthGuard],
  },
  //{ path: '**', redirectTo: 'notfound' },
  { path: 'unauthorized', component: UnauthorizedComponent },
];
