import { Injectable, Injector } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  constructor(private injector: Injector) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = localStorage.getItem('token');
    if (token) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }
    
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          // Token expirado o inválido
          this.handleTokenExpired();
        }
        return throwError(() => error);
      })
    );
  }

  private handleTokenExpired(): void {
    // Usar injector para evitar dependencia circular
    const authService = this.injector.get(AuthService);
    const router = this.injector.get(Router);
    const messageService = this.injector.get(MessageService);
    
    // Limpiar datos de autenticación
    authService.logout();
    
    // Mostrar mensaje de sesión expirada
    messageService.add({
      severity: 'warn',
      summary: 'Sesión Expirada',
      detail: 'Tu sesión ha caducado. Por favor, inicia sesión nuevamente.',
      life: 5000
    });
    
    // Redirigir al login
    router.navigate(['/auth/login']);
  }
}
