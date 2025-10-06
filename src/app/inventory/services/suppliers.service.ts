import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Supplier, SupplierCreate } from '../models/supplier.models';

@Injectable({ providedIn: 'root' })
export class SuppliersService {
  private baseUrl = '/api/suppliers';
  constructor(private http: HttpClient) {}

  getPaged(page=1, pageSize=50, search?:string): Observable<any> {
    let params = new HttpParams().set('page', page).set('pageSize', pageSize);
    if(search) params = params.set('search', search);
    return this.http.get(this.baseUrl, { params });
  }
  getAll(): Observable<Supplier[]> {
    return this.http.get<Supplier[]>(`${this.baseUrl}/all`);
  }
  get(id:number): Observable<Supplier> {
    return this.http.get<Supplier>(`${this.baseUrl}/${id}`);
  }
  create(dto: SupplierCreate): Observable<Supplier> {
    return this.http.post<Supplier>(this.baseUrl, dto);
  }
  update(id:number, dto: Partial<SupplierCreate>): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, dto);
  }
  delete(id:number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
