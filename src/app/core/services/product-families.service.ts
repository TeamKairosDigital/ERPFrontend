import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ProductFamily, ProductFamilyDto } from '../../shared/models/product-family.model';

@Injectable({
  providedIn: 'root'
})
export class ProductFamiliesService {
  private apiUrl = `${environment.apiUrl}/productfamilies`;

  constructor(private http: HttpClient) { }

  getAll(): Observable<ProductFamily[]> {
    return this.http.get<ProductFamily[]>(this.apiUrl);
  }

  getById(id: number): Observable<ProductFamily> {
    return this.http.get<ProductFamily>(`${this.apiUrl}/${id}`);
  }

  create(dto: ProductFamilyDto): Observable<ProductFamily> {
    return this.http.post<ProductFamily>(this.apiUrl, dto);
  }

  update(id: number, dto: ProductFamilyDto): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
