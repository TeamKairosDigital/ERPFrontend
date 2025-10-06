import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PurchaseOrdersService } from './purchase-orders.service';
import { PurchaseOrder, PurchaseOrderLine, PurchaseOrderStatus } from '../models/purchase-order.models';
import { SuppliersService } from '../services/suppliers.service';
import { ProductsService } from '../services/products.service';

@Component({
  selector: 'app-purchase-order-form',
  template: `
  <form [formGroup]="form" (ngSubmit)="save()" class="space-y-4" *ngIf="loaded">
    <div class="grid grid-cols-3 gap-4">
      <div>
        <label>Proveedor</label>
        <select formControlName="supplierId" class="input">
          <option *ngFor="let s of suppliers" [value]="s.id">{{s.name}}</option>
        </select>
      </div>
      <div>
        <label>Fecha</label>
        <input type="date" formControlName="orderDate" class="input" />
      </div>
      <div>
        <label>Estado</label>
        <select formControlName="status" class="input">
          <option *ngFor="let st of statuses" [value]="st">{{st}}</option>
        </select>
      </div>
    </div>
    <div>
      <div class="flex justify-between items-center mb-2">
        <h3 class="font-semibold">Líneas</h3>
        <button type="button" (click)="addLine()" class="btn-secondary">Agregar</button>
      </div>
      <table class="table w-full">
        <thead>
          <tr><th>Producto</th><th>Cant.</th><th>Precio</th><th>Total</th><th></th></tr>
        </thead>
        <tbody>
          <tr *ngFor="let line of lineGroups; let i = index" [formGroup]="line">
            <td>
              <select formControlName="productId" class="input">
                <option *ngFor="let p of products" [value]="p.id">{{p.name}}</option>
              </select>
            </td>
            <td><input type="number" formControlName="quantity" class="input w-24" /></td>
            <td><input type="number" formControlName="unitPrice" class="input w-28" /></td>
            <td class="text-right pr-4">{{ ((line.get('quantity')?.value||0) * (line.get('unitPrice')?.value||0)) | number:'1.2-2'}}</td>
            <td><button type="button" (click)="removeLine(i)" class="text-red-400">x</button></td>
          </tr>
        </tbody>
      </table>
      <div class="text-right font-semibold">Total: {{ total() | number:'1.2-2' }}</div>
    </div>
    <div class="flex gap-2">
      <button type="submit" class="btn-primary" [disabled]="form.invalid">Guardar</button>
      <button type="button" class="btn-secondary" (click)="router.navigate(['../'])">Cancelar</button>
    </div>
  </form>
  `
})
export class PurchaseOrderFormComponent implements OnInit {
  id?: number;
  statuses = Object.values(PurchaseOrderStatus);
  suppliers: any[] = [];
  products: any[] = [];
  loaded = false;
  form = this.fb.nonNullable.group({
    supplierId: [0 as number, Validators.required],
    orderDate: [new Date().toISOString().substring(0,10), Validators.required],
    status: [PurchaseOrderStatus.Draft, Validators.required],
    orderNumber: [''],
    notes: [''],
    lines: this.fb.array<FormGroup<any>>([])
  });
  get lines(){ return this.form.get('lines') as FormArray; }
  get lineGroups(){ return this.lines.controls as FormGroup[]; }
  constructor(private fb: FormBuilder, private route: ActivatedRoute, public router: Router, private service: PurchaseOrdersService, private suppliersService: SuppliersService, private productsService: ProductsService){}
  ngOnInit(){
    const idParam = this.route.snapshot.paramMap.get('id');
    this.id = idParam ? +idParam : undefined;
    this.loadLookups(() => {
      if(this.id){
        this.service.get(this.id).subscribe((po: PurchaseOrder) => {
          const { supplierId, orderDate, status, orderNumber, notes } = po;
          this.form.patchValue({ supplierId, orderDate, status, orderNumber, notes });
          po.lines.forEach((l: PurchaseOrderLine) => this.lines.push(this.createLine(l)));
          this.loaded = true;
        });
      } else {
        this.addLine();
        this.loaded = true;
      }
    });
  }
  loadLookups(done: () => void){
  this.suppliersService.getAll().subscribe((s: any) => { this.suppliers = s.items ?? s; this.productsService.getAll().subscribe((p: any) => { this.products = p.items ?? p; done(); }); });
  }
  createLine(l?: PurchaseOrderLine){
    return this.fb.nonNullable.group({
      productId: [l?.productId ?? 0, Validators.required],
      quantity: [l?.quantity ?? 1, [Validators.required, Validators.min(1)]],
      unitPrice: [l?.unitPrice ?? 0, [Validators.required, Validators.min(0)]],
    });
  }
  addLine(){ this.lines.push(this.createLine()); }
  removeLine(i: number){ this.lines.removeAt(i); }
  total(): number { return this.lines.controls.reduce((sum, c:any) => sum + (c.value.quantity || 0) * (c.value.unitPrice || 0), 0); }
  save(){
    const value = this.form.value as any;
    value.lines = value.lines as PurchaseOrderLine[];
    if(this.id){
      this.service.update(this.id, value as PurchaseOrder).subscribe(()=> this.router.navigate(['../../']));
    } else {
      this.service.create(value as PurchaseOrder).subscribe(()=> this.router.navigate(['../']));
    }
  }
}
