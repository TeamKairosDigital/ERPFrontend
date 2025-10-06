import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ProductSubfamily, ProductSubfamilyDto } from '../../shared/models/product-subfamily.model';

@Injectable({
  providedIn: 'root'
})
export class ProductSubfamiliesService {
  private apiUrl = `${environment.apiUrl}/productsubfamilies`;

  constructor(private http: HttpClient) { }

  getAll(): Observable<ProductSubfamily[]> {
    return this.http.get<ProductSubfamily[]>(this.apiUrl);
  }

  getById(id: number): Observable<ProductSubfamily> {
    return this.http.get<ProductSubfamily>(`${this.apiUrl}/${id}`);
  }

  create(dto: ProductSubfamilyDto): Observable<ProductSubfamily> {
    return this.http.post<ProductSubfamily>(this.apiUrl, dto);
  }

  update(id: number, dto: ProductSubfamilyDto): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
