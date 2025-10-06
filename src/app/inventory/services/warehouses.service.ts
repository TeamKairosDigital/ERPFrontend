import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Warehouse, WarehouseCreate } from '../models/warehouse.models';

@Injectable({ providedIn: 'root' })
export class WarehousesService {
  private baseUrl = 'https://localhost:7225/api/warehouses';
  constructor(private http: HttpClient) {}

  getPaged(page=1, pageSize=50, search?:string): Observable<any> {
    let params = new HttpParams().set('page', page).set('pageSize', pageSize);
    if(search) params = params.set('search', search);
    return this.http.get(this.baseUrl, { params });
  }
  getAll(): Observable<Warehouse[]> {
    return this.http.get<Warehouse[]>(this.baseUrl);
  }
  get(id:number): Observable<Warehouse> {
    return this.http.get<Warehouse>(`${this.baseUrl}/${id}`);
  }
  create(dto: WarehouseCreate): Observable<Warehouse> {
    return this.http.post<Warehouse>(this.baseUrl, dto);
  }
  update(id:number, dto: Partial<WarehouseCreate>): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, dto);
  }
  delete(id:number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
