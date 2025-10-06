import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardShellComponent } from './layout/components/dashboard-shell/dashboard-shell.component';
import { PermissionGuard } from './core/guards/permission.guard';

const routes: Routes = [
  { path: '', redirectTo: 'auth', pathMatch: 'full' },
  { path: 'auth', loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule) },
  {
    path: '',
    component: DashboardShellComponent,
    children: [
      { path: 'dashboard', loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule) },
      { path: 'products', loadChildren: () => import('./products/products.module').then(m => m.ProductsModule), canActivate:[PermissionGuard], data:{claims:['products.view']} },
      { path: 'customers', loadChildren: () => import('./customers/customers.module').then(m => m.CustomersModule), canActivate:[PermissionGuard], data:{claims:['customers.view']} },
      { path: 'users', loadChildren: () => import('./users/users.module').then(m => m.UsersModule), canActivate:[PermissionGuard], data:{roles:['Admin']} },
      { path: 'employees', loadChildren: () => import('./employees/employees.module').then(m => m.EmployeesModule), canActivate:[PermissionGuard], data:{claims:['employees.view']} },
      { path: 'activities', loadChildren: () => import('./activities/activities.module').then(m => m.ActivitiesModule), canActivate:[PermissionGuard], data:{claims:['activities.view']} },
      { path: 'inventory', loadChildren: () => import('./inventory/inventory.module').then(m => m.InventoryModule) },
      { path: 'production', loadChildren: () => import('./modules/production/production.module').then(m => m.ProductionModule) },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
