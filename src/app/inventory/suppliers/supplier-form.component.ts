import { Component, OnInit, OnChanges, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { SuppliersService } from '../services/suppliers.service';
import { Supplier } from '../models/supplier.models';

@Component({
  selector: 'app-supplier-form',
  template: `
  <p-dialog 
    [visible]="visible" 
    [modal]="true" 
    [closable]="true" 
    [draggable]="false" 
    [resizable]="false"
    [style]="{width: '50vw'}"
    (onHide)="onCancel()">
    <ng-template pTemplate="header">
      <span class="text-xl font-semibold">{{model ? 'Editar' : 'Nuevo'}} Proveedor</span>
    </ng-template>
    
    <form [formGroup]="form" (ngSubmit)="onSave()" class="grid gap-4 md:grid-cols-2">
      <div class="p-field">
        <label for="name">Nombre *</label>
        <input id="name" pInputText formControlName="name" class="w-full" />
        <small class="p-error" *ngIf="form.get('name')?.invalid && form.get('name')?.touched">
          El nombre es requerido
        </small>
      </div>
      
      <div class="p-field">
        <label for="contactName">Contacto</label>
        <input id="contactName" pInputText formControlName="contactName" class="w-full" />
      </div>
      
      <div class="p-field">
        <label for="email">Email *</label>
        <input id="email" pInputText formControlName="email" type="email" class="w-full" />
        <small class="p-error" *ngIf="form.get('email')?.invalid && form.get('email')?.touched">
          Email inválido
        </small>
      </div>
      
      <div class="p-field">
        <label for="phone">Teléfono</label>
        <input id="phone" pInputText formControlName="phone" class="w-full" />
      </div>
      
      <div class="p-field md:col-span-2">
        <label for="address">Dirección</label>
        <textarea id="address" pInputTextarea formControlName="address" class="w-full" rows="3"></textarea>
      </div>
      
      <div class="p-field md:col-span-2">
        <p-checkbox formControlName="isActive" [binary]="true" inputId="isActive"></p-checkbox>
        <label for="isActive" class="ml-2">Activo</label>
      </div>
    </form>
    
    <ng-template pTemplate="footer">
      <div class="flex gap-2 justify-content-end">
        <button pButton type="button" label="Cancelar" icon="pi pi-times" 
                class="p-button-text" (click)="onCancel()" [disabled]="loading"></button>
        <button pButton type="button" label="Guardar" icon="pi pi-check" 
                (click)="onSave()" [disabled]="form.invalid || loading" [loading]="loading"></button>
      </div>
    </ng-template>
  </p-dialog>
  `
})
export class SupplierFormComponent implements OnInit, OnChanges {
  @Input() visible = false;
  @Input() model: Supplier | null = null;
  @Input() loading = false;
  @Output() save = new EventEmitter<Partial<Supplier>>();
  @Output() cancel = new EventEmitter<void>();

  form = this.fb.nonNullable.group({
    name:['', Validators.required],
    contactName:[''],
    email:['',[Validators.required, Validators.email]],
    phone:[''],
    address:[''],
    isActive:[true]
  });

  constructor(
    private fb: FormBuilder,
    private service: SuppliersService
  ){}

  ngOnInit(){
    if (this.model) {
      this.form.patchValue(this.model);
    } else {
      this.form.reset({
        name: '',
        contactName: '',
        email: '',
        phone: '',
        address: '',
        isActive: true
      });
    }
  }

  ngOnChanges() {
    if (this.model) {
      this.form.patchValue(this.model);
    } else {
      this.form.reset({
        name: '',
        contactName: '',
        email: '',
        phone: '',
        address: '',
        isActive: true
      });
    }
  }

  onSave(){
    if(this.form.invalid) return;
    const formData = this.form.getRawValue();
    this.save.emit(formData);
  }

  onCancel(){
    this.cancel.emit();
  }
}

