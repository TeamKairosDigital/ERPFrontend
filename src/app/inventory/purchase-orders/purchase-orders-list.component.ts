import { Component, OnInit } from '@angular/core';
import { PurchaseOrdersService } from './purchase-orders.service';
import { PurchaseOrder } from '../models/purchase-order.models';
import { Router } from '@angular/router';

@Component({
  selector: 'app-purchase-orders-list',
  template: `
  <div class="flex items-center mb-4 gap-2">
    <input [(ngModel)]="search" (ngModelChange)="load()" placeholder="Buscar" class="input flex-1" />
    <button class="btn-primary" (click)="router.navigate(['./purchase-orders/new'])">Nuevo</button>
  </div>
  <table class="table w-full">
    <thead>
      <tr>
  <th>Número</th>
        <th>Proveedor</th>
        <th>Fecha</th>
        <th>Estado</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let o of orders" (click)="edit(o)" class="cursor-pointer hover:bg-slate-700">
  <td>{{o.orderNumber}}</td>
        <td>{{o.supplierName}}</td>
        <td>{{o.orderDate | date}}</td>
        <td>{{o.status}}</td>
        <td><button (click)="edit(o); $event.stopPropagation()" class="text-xs px-2 py-1 bg-blue-600 rounded">Editar</button></td>
      </tr>
    </tbody>
  </table>
  `
})
export class PurchaseOrdersListComponent implements OnInit {
  orders: PurchaseOrder[] = [];
  search = '';
  constructor(private service: PurchaseOrdersService, public router: Router){}
  ngOnInit(){ this.load(); }
  load(){ this.service.getAll().subscribe((r: any) => this.orders = (r.items ?? r) as PurchaseOrder[]); }
  edit(o: PurchaseOrder){ this.router.navigate(['./inventory/purchase-orders', o.id, 'edit']); }
}
