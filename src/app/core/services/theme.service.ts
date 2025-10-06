import { Injectable } from '@angular/core';

// Handles dynamic loading of PrimeNG themes via <link id="theme-css"> tag.
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly STORAGE_KEY = 'ui.theme';
  private currentTheme: string | null = null;

  // Default themes (light/dark)
  readonly lightTheme = 'lara-light-blue';
  readonly darkTheme = 'lara-dark-blue';

  init() {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    const theme = saved || this.lightTheme; // Cambiar a lightTheme por defecto
    this.applyTheme(theme, false);
  }

  get active(): string | null { return this.currentTheme; }
  isDark(): boolean { return this.currentTheme === this.darkTheme; }
  
  // Método de depuración
  debugTheme() {
    console.log('Current theme:', this.currentTheme);
    console.log('Is dark:', this.isDark());
    console.log('HTML classes:', document.documentElement.className);
    console.log('Body classes:', document.body.className);
    const themeLink = document.getElementById('theme-css') as HTMLLinkElement;
    console.log('Theme CSS link:', themeLink?.href);
    console.log('Body background:', getComputedStyle(document.body).backgroundColor);
    console.log('Body color:', getComputedStyle(document.body).color);
    
    // Mostrar variables CSS del tema
    const computedStyle = getComputedStyle(document.documentElement);
    console.log('--surface-ground:', computedStyle.getPropertyValue('--surface-ground'));
    console.log('--text-color:', computedStyle.getPropertyValue('--text-color'));
    console.log('--surface-0:', computedStyle.getPropertyValue('--surface-0'));
    console.log('--surface-card:', computedStyle.getPropertyValue('--surface-card'));
  }

  toggle() {
    const next = this.isDark() ? this.lightTheme : this.darkTheme;
    this.applyTheme(next);
  }

  applyTheme(theme: string, persist: boolean = true) {
    const href = `assets/themes/${theme}/theme.css`;
    let link = document.getElementById('theme-css') as HTMLLinkElement | null;
    
    if (!link) {
      link = document.createElement('link');
      link.id = 'theme-css';
      link.rel = 'stylesheet';
      link.type = 'text/css';
      document.head.appendChild(link);
    }
    
    // Forzar recarga del CSS agregando timestamp
    const timestamp = new Date().getTime();
    link.href = `${href}?v=${timestamp}`;
    this.currentTheme = theme;
    
    // Esperar a que el CSS se cargue completamente
    link.onload = () => {
      // Pequeño delay para asegurar que las variables CSS se actualicen
      setTimeout(() => {
        this.applyThemeToBody();
      }, 100);
    };
    
    // Si el CSS ya está cargado, aplicar inmediatamente
    if (link.sheet) {
      setTimeout(() => {
        this.applyThemeToBody();
      }, 100);
    }
    
    // Persistir en localStorage
    if (persist) {
      localStorage.setItem(this.STORAGE_KEY, theme);
    }
    
    // Disparar evento personalizado para notificar cambio de tema
    window.dispatchEvent(new CustomEvent('theme-changed', { 
      detail: { theme, isDark: this.isDark() } 
    }));
  }
  
  private applyThemeToBody() {
    // Aplicar las variables CSS del tema al body de forma nativa
    const body = document.body;
    const root = document.documentElement;
    
    // Obtener las variables CSS del tema desde el root
    const computedStyle = getComputedStyle(root);
    const surfaceGround = computedStyle.getPropertyValue('--surface-ground');
    const textColor = computedStyle.getPropertyValue('--text-color');
    
    // Aplicar al body usando las variables nativas de PrimeNG
    body.style.setProperty('background-color', `var(--surface-ground)`);
    body.style.setProperty('color', `var(--text-color)`);
  }
}
