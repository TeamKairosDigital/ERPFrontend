import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { SessionExpiredService } from '../../../core/services/session-expired.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-session-expired-modal',
  template: `
    <div *ngIf="showModal" class="modal-overlay" (click)="goToLogin()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2>⚠️ Sesión Expirada</h2>
        </div>
        
        <div class="modal-body">
          <div class="text-center">
            <div class="icon">🕐</div>
            <h3>Tu sesión ha caducado</h3>
            <p>
              Por seguridad, tu sesión ha expirado después de 15 minutos de inactividad.
              <br>
              Por favor, inicia sesión nuevamente para continuar.
            </p>
          </div>
        </div>
        
        <div class="modal-footer">
          <button class="btn btn-primary" (click)="goToLogin()">
            Ir al Login
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 9999;
    }
    
    .modal-content {
      background: white;
      border-radius: 8px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
      max-width: 400px;
      width: 90%;
      max-height: 90vh;
      overflow-y: auto;
    }
    
    .modal-header {
      background-color: #fef3c7;
      border-bottom: 1px solid #f59e0b;
      padding: 1rem 1.5rem;
      border-radius: 8px 8px 0 0;
    }
    
    .modal-header h2 {
      margin: 0;
      color: #92400e;
      font-size: 1.25rem;
      font-weight: 600;
    }
    
    .modal-body {
      padding: 2rem 1.5rem;
    }
    
    .text-center {
      text-align: center;
    }
    
    .icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }
    
    .modal-body h3 {
      margin: 0 0 1rem 0;
      color: #1f2937;
      font-size: 1.125rem;
      font-weight: 600;
    }
    
    .modal-body p {
      margin: 0;
      color: #6b7280;
      line-height: 1.5;
    }
    
    .modal-footer {
      padding: 1rem 1.5rem;
      border-top: 1px solid #e5e7eb;
      text-align: center;
    }
    
    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 6px;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 0.2s;
    }
    
    .btn-primary {
      background-color: #3b82f6;
      color: white;
    }
    
    .btn-primary:hover {
      background-color: #2563eb;
    }
  `]
})
export class SessionExpiredModalComponent implements OnInit, OnDestroy {
  showModal = false;
  private destroy$ = new Subject<void>();

  constructor(
    private sessionExpiredService: SessionExpiredService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.sessionExpiredService.sessionExpired$
      .pipe(takeUntil(this.destroy$))
      .subscribe(expired => {
        this.showModal = expired;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  goToLogin(): void {
    this.showModal = false;
    this.router.navigate(['/auth/login']);
  }
}
