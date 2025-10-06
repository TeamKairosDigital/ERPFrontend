import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard-shell',
  templateUrl: './dashboard-shell.component.html',
  styleUrls: ['./dashboard-shell.component.scss']
})
export class DashboardShellComponent implements OnInit {
  sidebarVisible = false;

  ngOnInit(): void {
    // El drawer inicia cerrado por defecto
    this.sidebarVisible = false;
  }

  toggleSidebar() {
    this.sidebarVisible = !this.sidebarVisible;
  }
}
