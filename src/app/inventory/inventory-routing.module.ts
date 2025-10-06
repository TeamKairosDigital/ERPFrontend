import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductClassificationsListComponent } from './components/product-classifications-list/product-classifications-list.component';
import { ProductsListComponent } from './products/products-list.component';
import { WarehousesListComponent } from './warehouses/warehouses-list.component';
import { SuppliersListComponent } from './suppliers/suppliers-list.component';
import { PurchaseOrdersListComponent } from './purchase-orders/purchase-orders-list.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full'
  },
  {
    path: 'products',
    component: ProductsListComponent
  },
  {
    path: 'warehouses',
    component: WarehousesListComponent
  },
  {
    path: 'suppliers',
    component: SuppliersListComponent
  },
  {
    path: 'purchase-orders',
    component: PurchaseOrdersListComponent
  },
  {
    path: 'product-classifications',
    component: ProductClassificationsListComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InventoryRoutingModule { }