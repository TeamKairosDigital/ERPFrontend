import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApiService } from './api.service';
import { LoginRequest, LoginResponse, RegisterRequest } from '../../shared/models/auth.models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenSubject = new BehaviorSubject<string | null>(localStorage.getItem('token'));
  token$ = this.tokenSubject.asObservable();

  constructor(
    private http: HttpClient,
    private apiService: ApiService
  ) { }

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiService.apiUrl}/auth/login`, request).pipe(
      tap(response => {
        const tok = response.accessToken || response.token || '';
        localStorage.setItem('token', tok);
        localStorage.setItem('refreshToken', response.refreshToken);
        this.tokenSubject.next(tok);
      })
    );
  }

  setTokenSilently(token: string) { // for refresh flows
    localStorage.setItem('token', token);
    this.tokenSubject.next(token);
  }

  register(request: RegisterRequest): Observable<any> {
    return this.http.post(`${this.apiService.apiUrl}/auth/register`, request);
  }

  logout(): void {
    // Limpiar todos los datos de autenticación del localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    localStorage.removeItem('userData');
    localStorage.removeItem('authData');
    
    // Limpiar cualquier otro dato relacionado con la sesión
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key.includes('auth') || key.includes('user') || key.includes('session'))) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key));
    
    // Notificar que el token ha sido eliminado
    this.tokenSubject.next(null);
  }

  get isLoggedIn(): boolean {
    const token = localStorage.getItem('token');
    if (!token) return false;
    
    // Verificar si el token está expirado
    return !this.isTokenExpired(token);
  }

  private isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      return payload.exp < currentTime;
    } catch {
      return true; // Si no se puede decodificar, considerarlo expirado
    }
  }

  private decode(): any | null {
    const token = localStorage.getItem('token');
    if (!token) return null;
    try {
      return JSON.parse(atob(token.split('.')[1]));
    } catch { return null; }
  }

  getUserMinimal(): { name: string; email?: string; initials: string } | null {
    const payload = this.decode();
    if (!payload) return null;
    const name = payload['unique_name'] || payload['name'] || payload['sub'] || 'User';
    const email = payload['email'];
    const initials = name.split(' ').map((p: string) => p[0]).join('').substring(0,2).toUpperCase();
    return { name, email, initials };
  }

  getUserContext(): { roles: string[]; claims: string[] } {
    const payload = this.decode();
    if (!payload) return { roles: [], claims: [] };

    // Typical JWT patterns: role claim might be 'role' or an array, permissions maybe 'permissions' or 'claims'
    let roles: string[] = [];
    if (Array.isArray(payload['role'])) roles = payload['role'];
    else if (payload['role']) roles = [payload['role']];
    else if (payload['roles']) {
      if (Array.isArray(payload['roles'])) roles = payload['roles']; else roles = [payload['roles']];
    }

    // Permissions stored as single CSV claim 'perms'
    let claims: string[] = [];
    if (payload['perms']) {
      claims = String(payload['perms']).split(',').filter((x: string) => !!x);
    } else if (Array.isArray(payload['permissions'])) {
      claims = payload['permissions'];
    }

    return { roles, claims };
  }
}
