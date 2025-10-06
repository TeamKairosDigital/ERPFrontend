import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Employee } from '../../../shared/models/employee.model';
import { PagedResult } from '../../../shared/models/paged-result.model';

interface GetPagedParams {
  page?: number;
  pageSize?: number;
  search?: string;
  position?: string;
  isAlsoCustomer?: boolean;
}

@Injectable({ providedIn: 'root' })
export class EmployeesService {
  private baseUrl = `${environment.apiUrl}/employees`;
  constructor(private http: HttpClient) {}

  getPaged(params: GetPagedParams): Observable<PagedResult<Employee>> {
    let httpParams = new HttpParams();
    if (params.page !== undefined) httpParams = httpParams.set('page', params.page);
    if (params.pageSize !== undefined) httpParams = httpParams.set('pageSize', params.pageSize);
    if (params.search) httpParams = httpParams.set('search', params.search);
    if (params.position) httpParams = httpParams.set('position', params.position);
    if (params.isAlsoCustomer !== undefined) httpParams = httpParams.set('isAlsoCustomer', params.isAlsoCustomer);
    return this.http.get<PagedResult<Employee>>(`${this.baseUrl}/paged`, { params: httpParams });
  }

  exportCsv(): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/export`, { params: new HttpParams().set('format', 'csv'), responseType: 'blob' });
  }

  create(payload: Partial<Employee>): Observable<Employee> {
    return this.http.post<Employee>(this.baseUrl, payload);
  }

  update(id: number, payload: Partial<Employee>): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}