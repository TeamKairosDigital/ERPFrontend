import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ProductClassification, ProductClassificationDto } from '../../shared/models/product-classification.model';

@Injectable({
  providedIn: 'root'
})
export class ProductClassificationsService {
  private apiUrl = `${environment.apiUrl}/productclassifications`;

  constructor(private http: HttpClient) { }

  getAll(): Observable<ProductClassification[]> {
    return this.http.get<ProductClassification[]>(this.apiUrl);
  }

  getById(id: number): Observable<ProductClassification> {
    return this.http.get<ProductClassification>(`${this.apiUrl}/${id}`);
  }

  create(dto: ProductClassificationDto): Observable<ProductClassification> {
    return this.http.post<ProductClassification>(this.apiUrl, dto);
  }

  update(id: number, dto: ProductClassificationDto): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
