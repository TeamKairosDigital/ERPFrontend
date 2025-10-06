import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MessageService } from 'primeng/api';

// PrimeNG Modules
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { CheckboxModule } from 'primeng/checkbox';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { ToolbarModule } from 'primeng/toolbar';
import { DropdownModule } from 'primeng/dropdown';
import { InputNumberModule } from 'primeng/inputnumber';

// Components
import { ActivitiesListComponent } from './components/activities-list/activities-list.component';
import { ActivityFormComponent } from './components/activity-form/activity-form.component';
import { ActivitiesRoutingModule } from './activities-routing.module';

@NgModule({
  declarations: [
    ActivitiesListComponent,
    ActivityFormComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ActivitiesRoutingModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    DialogModule,
    InputTextareaModule,
    CheckboxModule,
    ProgressSpinnerModule,
    ToastModule,
    TooltipModule,
    ToolbarModule,
    DropdownModule,
    InputNumberModule
  ],
  exports: [
    ActivitiesListComponent,
    ActivityFormComponent
  ],
  providers: [
    MessageService
  ]
})
export class ActivitiesModule { }
