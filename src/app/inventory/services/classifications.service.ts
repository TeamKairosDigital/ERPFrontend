import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductClassification, ProductClassificationCreate } from '../models/classification.models';

@Injectable({ providedIn: 'root' })
export class ClassificationsService {
  private baseUrl = '/api/productclassifications';
  constructor(private http: HttpClient) {}

  getPaged(page=1, pageSize=50, search?:string): Observable<any> {
    let params = new HttpParams().set('page', page).set('pageSize', pageSize);
    if(search) params = params.set('search', search);
    return this.http.get(this.baseUrl, { params });
  }
  getAll(): Observable<ProductClassification[]> {
    return this.http.get<ProductClassification[]>(`${this.baseUrl}/all`);
  }
  get(id:number): Observable<ProductClassification> {
    return this.http.get<ProductClassification>(`${this.baseUrl}/${id}`);
  }
  create(dto: ProductClassificationCreate): Observable<ProductClassification> {
    return this.http.post<ProductClassification>(this.baseUrl, dto);
  }
  update(id:number, dto: Partial<ProductClassificationCreate>): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, dto);
  }
  delete(id:number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
