import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PurchaseOrder } from '../models/purchase-order.models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PurchaseOrdersService {
  private base = environment.apiUrl + '/purchase-orders';
  constructor(private http: HttpClient){}
  getAll(): Observable<PurchaseOrder[]> { return this.http.get<PurchaseOrder[]>(this.base); }
  get(id: number): Observable<PurchaseOrder> { return this.http.get<PurchaseOrder>(`${this.base}/${id}`); }
  create(dto: PurchaseOrder): Observable<PurchaseOrder>{ return this.http.post<PurchaseOrder>(this.base, dto); }
  update(id: number, dto: PurchaseOrder): Observable<void>{ return this.http.put<void>(`${this.base}/${id}`, dto); }
  delete(id: number): Observable<void>{ return this.http.delete<void>(`${this.base}/${id}`); }
}
