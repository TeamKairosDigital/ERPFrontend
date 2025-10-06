import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { InventoryRoutingModule } from './inventory-routing.module';

// PrimeNG Modules
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ToastModule } from 'primeng/toast';
import { DropdownModule } from 'primeng/dropdown';
import { InputNumberModule } from 'primeng/inputnumber';
import { ToolbarModule } from 'primeng/toolbar';
import { MessageService } from 'primeng/api';

// Components
import { ProductClassificationsListComponent } from './components/product-classifications-list/product-classifications-list.component';
import { ProductClassificationFormComponent } from './components/product-classification-form/product-classification-form.component';
import { InventoryComponent } from './inventory.component';
import { ProductsListComponent } from './products/products-list.component';
import { ProductFormComponent } from './products/product-form.component';
import { WarehousesListComponent } from './warehouses/warehouses-list.component';
import { WarehouseFormComponent } from './warehouses/warehouse-form.component';
import { SuppliersListComponent } from './suppliers/suppliers-list.component';
import { SupplierFormComponent } from './suppliers/supplier-form.component';
import { PurchaseOrdersListComponent } from './purchase-orders/purchase-orders-list.component';
import { PurchaseOrderFormComponent } from './purchase-orders/purchase-order-form.component';

@NgModule({
  declarations: [
    InventoryComponent,
    ProductClassificationsListComponent,
    ProductClassificationFormComponent,
    ProductsListComponent,
    ProductFormComponent,
    WarehousesListComponent,
    WarehouseFormComponent,
    SuppliersListComponent,
    SupplierFormComponent,
    PurchaseOrdersListComponent,
    PurchaseOrderFormComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    InventoryRoutingModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    DialogModule,
    CheckboxModule,
    InputTextareaModule,
    TagModule,
    TooltipModule,
    ProgressSpinnerModule,
    ToastModule,
    DropdownModule,
    InputNumberModule,
    ToolbarModule
  ],
  providers: [MessageService]
})
export class InventoryModule { }