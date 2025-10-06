import { Injectable, Injector } from '@angular/core';
import { BehaviorSubject, Observable, timer } from 'rxjs';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root'
})
export class SessionExpiredService {
  private sessionExpiredSubject = new BehaviorSubject<boolean>(false);
  public sessionExpired$ = this.sessionExpiredSubject.asObservable();

  private warningTimer: any;
  private readonly WARNING_TIME = 2 * 60 * 1000; // 2 minutos antes de expirar
  private readonly SESSION_DURATION = 15 * 60 * 1000; // 15 minutos (debe coincidir con el backend)
  
  // TODO: Hacer esto configurable desde el backend
  // Por ahora está hardcodeado, pero se puede obtener desde una API de configuración

  constructor(private injector: Injector) {
    this.startSessionTimer();
  }

  private startSessionTimer(): void {
    const authService = this.injector.get(AuthService);
    if (!authService.isLoggedIn) return;

    // Limpiar timer anterior si existe
    if (this.warningTimer) {
      clearTimeout(this.warningTimer);
    }

    // Configurar timer para mostrar advertencia
    this.warningTimer = setTimeout(() => {
      this.showSessionWarning();
    }, this.SESSION_DURATION - this.WARNING_TIME);

    // Configurar timer para expirar sesión
    setTimeout(() => {
      this.handleSessionExpired();
    }, this.SESSION_DURATION);
  }

  private showSessionWarning(): void {
    const messageService = this.injector.get(MessageService);
    messageService.add({
      severity: 'warn',
      summary: 'Sesión por Expirar',
      detail: 'Tu sesión expirará en 2 minutos. Guarda tu trabajo.',
      life: 10000
    });
  }

  private handleSessionExpired(): void {
    const authService = this.injector.get(AuthService);
    const router = this.injector.get(Router);
    const messageService = this.injector.get(MessageService);
    
    this.sessionExpiredSubject.next(true);
    authService.logout();
    
    messageService.add({
      severity: 'error',
      summary: 'Sesión Expirada',
      detail: 'Tu sesión ha caducado. Por favor, inicia sesión nuevamente.',
      life: 5000
    });
    
    router.navigate(['/auth/login']);
  }

  public resetSessionTimer(): void {
    this.startSessionTimer();
  }

  public clearSessionTimer(): void {
    if (this.warningTimer) {
      clearTimeout(this.warningTimer);
      this.warningTimer = null;
    }
  }
}
