import { Component, OnInit } from '@angular/core';
import { ClassificationsService } from '../services/classifications.service';
import { ProductClassification } from '../models/classification.models';

@Component({
  selector: 'app-classifications-list',
  template: `
  <div class="flex items-center justify-between mb-4">
    <h2 class="text-xl font-semibold">Clasificaciones</h2>
    <a routerLink="new" class="btn-primary">Nueva</a>
  </div>
  <div class="flex gap-2 mb-3">
    <input class="input flex-1" placeholder="Buscar..." [(ngModel)]="search" (keyup.enter)="load()">
    <button class="btn-secondary" (click)="load()">Buscar</button>
  </div>
  <table class="table w-full">
    <thead>
      <tr>
        <th>Nombre</th>
        <th>Compra</th>
        <th>Venta</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let c of items">
        <td>{{c.name}}</td>
        <td>{{c.showInPurchase ? 'Sí':'No'}}</td>
        <td>{{c.showInSales ? 'Sí':'No'}}</td>
        <td>
          <a [routerLink]="[c.id,'edit']" class="text-blue-400 hover:underline mr-2">Editar</a>
          <button class="text-red-500 hover:underline" (click)="remove(c)">Borrar</button>
        </td>
      </tr>
    </tbody>
  </table>
  `
})
export class ClassificationsListComponent implements OnInit {
  items: ProductClassification[] = [];
  search = '';
  constructor(private service: ClassificationsService){}
  ngOnInit(){ this.load(); }
  load(){
    this.service.getPaged(1,100,this.search).subscribe(res => {
      this.items = res.items ?? res;
    });
  }
  remove(c: ProductClassification){
    if(!confirm('¿Eliminar clasificación?')) return;
    this.service.delete(c.id).subscribe(()=> this.load());
  }
}
