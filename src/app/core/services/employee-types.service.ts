import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EmployeeType, EmployeeTypeDto } from '../../shared/models/employee-type.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EmployeeTypesService {
  private apiUrl = `${environment.apiUrl}/employeetypes`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<EmployeeType[]> {
    return this.http.get<EmployeeType[]>(this.apiUrl);
  }

  getById(id: number): Observable<EmployeeType> {
    return this.http.get<EmployeeType>(`${this.apiUrl}/${id}`);
  }

  create(employeeType: EmployeeTypeDto): Observable<EmployeeType> {
    return this.http.post<EmployeeType>(this.apiUrl, employeeType);
  }

  update(id: number, employeeType: EmployeeTypeDto): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, employeeType);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
