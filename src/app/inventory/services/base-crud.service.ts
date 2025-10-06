import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export abstract class BaseCrudService<TCreate, TEntity> {
  protected constructor(
    protected http: HttpClient,
    protected baseUrl: string
  ) {}

  getPaged(page=1, pageSize=10, search?: string): Observable<any> {
    let params = new HttpParams()
      .set('page', page)
      .set('pageSize', pageSize);
    if (search) params = params.set('search', search);
    return this.http.get<any>(this.baseUrl, { params });
  }

  getAll(): Observable<TEntity[]> {
    return this.http.get<TEntity[]>(this.baseUrl);
  }

  get(id: number): Observable<TEntity> {
    return this.http.get<TEntity>(`${this.baseUrl}/${id}`);
  }

  create(dto: TCreate): Observable<TEntity> {
    return this.http.post<TEntity>(this.baseUrl, dto);
  }

  update(id: number, dto: Partial<TCreate>): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
