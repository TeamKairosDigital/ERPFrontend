import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-topbar',
  templateUrl: './topbar.component.html',
  styleUrls: ['./topbar.component.scss']
})
export class TopbarComponent implements OnInit {
  @Output() toggleSidebar = new EventEmitter<void>();
  user = this.auth.getUserMinimal();
  userMenuOpen = false;
  dark = true;

  constructor(private auth: AuthService, private theme: ThemeService, private router: Router) {}

  ngOnInit(): void {
    this.theme.init();
    this.dark = this.theme.isDark();
  }

  logout() { 
    this.auth.logout(); 
    this.router.navigate(['/auth']); 
  }
  toggleTheme() { 
    this.theme.toggle(); 
    this.dark = this.theme.isDark();
    this.theme.debugTheme(); // Depuración
  }
}
