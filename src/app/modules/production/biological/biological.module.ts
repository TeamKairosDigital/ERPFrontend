import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BiologicalRoutingModule } from './biological-routing.module';
import { MessageService } from 'primeng/api';

// PrimeNG Modules
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { DialogModule } from 'primeng/dialog';
import { CheckboxModule } from 'primeng/checkbox';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { TagModule } from 'primeng/tag';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { CardModule } from 'primeng/card';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { TooltipModule } from 'primeng/tooltip';
import { CalendarModule } from 'primeng/calendar';

// Components
import { RegionLotsListComponent } from './region-lots/region-lots-list.component';
import { RegionLotFormComponent } from './region-lots/region-lot-form.component';
import { ExtraCostsListComponent } from './extra-costs/extra-costs-list.component';
import { ExtraCostFormComponent } from './extra-costs/extra-cost-form.component';
import { BiologicalProductsListComponent } from './biological-products/biological-products-list.component';
import { BiologicalProductFormComponent } from './biological-products/biological-product-form.component';
import { BiologicalProductPhasesComponent } from './biological-products/biological-product-phases.component';
import { WorkOrdersComponent } from './biological-products/work-orders.component';

// Services
import { RegionLotsService } from './services/region-lots.service';
import { ExtraCostsService } from './services/extra-costs.service';
import { BiologicalProductPhasesService } from './services/biological-product-phases.service';
import { ProductsService } from '../../../inventory/services/products.service';
import { ProductClassificationsService } from '../../../inventory/services/product-classifications.service';
import { UnitsService } from '../../../inventory/services/units.service';
import { WarehousesService } from '../../../inventory/services/warehouses.service';
import { WorkOrdersService } from './services/work-orders.service';
import { ActivitiesService } from '../../../core/services/activities.service';
import { EmployeesService } from '../../../employees/core/services/employees.service';

@NgModule({
  declarations: [
    RegionLotsListComponent,
    RegionLotFormComponent,
    ExtraCostsListComponent,
    ExtraCostFormComponent,
    BiologicalProductsListComponent,
    BiologicalProductFormComponent,
    BiologicalProductPhasesComponent,
    WorkOrdersComponent
  ],
  imports: [
    CommonModule,
    BiologicalRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    DropdownModule,
    DialogModule,
    CheckboxModule,
    ToastModule,
    ToolbarModule,
    TagModule,
    ProgressSpinnerModule,
    CardModule,
    InputTextareaModule,
    TooltipModule,
    CalendarModule
  ],
  providers: [
    MessageService,
    RegionLotsService,
    ExtraCostsService,
    BiologicalProductPhasesService,
    ProductsService,
    ProductClassificationsService,
    UnitsService,
    WarehousesService,
    WorkOrdersService,
    ActivitiesService,
    EmployeesService
  ]
})
export class BiologicalModule { }
