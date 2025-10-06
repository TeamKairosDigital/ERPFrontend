import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ClassificationsService } from '../services/classifications.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-classification-form',
  template: `
  <h2 class="text-xl font-semibold mb-4">{{editing ? 'Editar':'Nueva'}} Clasificación</h2>
  <form [formGroup]="form" (ngSubmit)="save()" class="grid gap-4 md:grid-cols-2">
    <label>Nombre<input formControlName="name" class="input" /></label>
    <label class="md:col-span-2">Descripción<textarea formControlName="description" class="input"></textarea></label>
    <label class="flex items-center gap-2">
      <input type="checkbox" formControlName="showInPurchase" /> En Compras
    </label>
    <label class="flex items-center gap-2">
      <input type="checkbox" formControlName="showInSales" /> En Ventas
    </label>
    <div class="col-span-2 flex gap-2 mt-4">
      <button class="btn-primary" type="submit" [disabled]="form.invalid">Guardar</button>
      <button class="btn-secondary" type="button" (click)="back()">Cancelar</button>
    </div>
  </form>
  `
})
export class ClassificationFormComponent implements OnInit {
  form = this.fb.nonNullable.group({
    name:['', Validators.required],
    description:[''],
    showInPurchase:[true],
    showInSales:[true]
  });
  editing = false;
  id?: number;

  constructor(
    private fb:FormBuilder,
    private service:ClassificationsService,
    private route:ActivatedRoute,
    private router:Router
  ){}

  ngOnInit(){
    const id = this.route.snapshot.paramMap.get('id');
    if(id){
      this.editing = true;
      this.id = +id;
      this.service.get(this.id!).subscribe(c => this.form.patchValue(c));
    }
  }

  save(){
    if(this.form.invalid) return;
    const v = this.form.getRawValue();
    if(this.editing){
      this.service.update(this.id!, v as any).subscribe(()=> this.back());
    } else {
      this.service.create(v as any).subscribe(()=> this.back());
    }
  }

  back(){
    this.router.navigate(['../'], { relativeTo: this.route.parent });
  }
}
