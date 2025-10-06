import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { NavigationService } from '../../../core/services/navigation.service';
import { NavSection, NavItem } from '../../../core/models/navigation-item.model';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit, OnDestroy {
  @Input() visible = false;
  sections: NavSection[] = [];
  menuItems: MenuItem[] = [];
  private sub?: Subscription;

  constructor(private nav: NavigationService, private router: Router) {}

  ngOnInit(): void {
    this.sections = this.nav.getSections();
    this.menuItems = this.toMenuItems(this.sections);
    
    this.sub = this.nav.sections$.subscribe(secs => {
      this.sections = secs;
      this.menuItems = this.toMenuItems(secs);
    });
  }

  ngOnDestroy(): void { this.sub?.unsubscribe(); }


  isActive(item: NavItem): boolean {
    if (!item.route) return false;
    return this.router.isActive(item.route, { paths: 'exact', matrixParams: 'ignored', queryParams: 'ignored', fragment: 'ignored' });
  }

  private toMenuItems(sections: NavSection[]): MenuItem[] {
    const items: MenuItem[] = [];
    for (const section of sections) {
      if (section.label) {
        // Verificar si alguna subsección está activa
        const hasActiveItem = this.hasActiveItemInSection(section.items);
        
        // Sección con título - expandida si tiene elemento activo
        items.push({
          label: section.label,
          icon: this.getSectionIcon(section.label),
          items: section.items.map(item => this.navItemToMenuItem(item)),
          expanded: hasActiveItem,
          tooltip: undefined,
          tooltipOptions: undefined
        });
      } else {
        // Items sin sección (como Dashboard)
        for (const item of section.items) {
          items.push(this.navItemToMenuItem(item));
        }
      }
    }
    return items;
  }

  private getSectionIcon(sectionLabel: string): string {
    const iconMap: { [key: string]: string } = {
      'Inventario': 'pi pi-box',
      'Recursos Humanos': 'pi pi-users',
      'Ventas': 'pi pi-shopping-cart',
      'Producción': 'pi pi-cog'
    };
    return iconMap[sectionLabel] || 'pi pi-folder';
  }

  private navItemToMenuItem(item: NavItem): MenuItem {
    const isActive = this.isActive(item);
    const hasActiveChild = item.children ? this.hasActiveItemInSection(item.children) : false;
    
    const menu: MenuItem = {
      label: item.label,
      icon: item.icon,
      routerLink: item.route,
      command: item.route ? () => {} : undefined,
      items: item.children?.map(c => this.navItemToMenuItem(c)),
      expanded: item.children ? hasActiveChild : undefined,
      styleClass: isActive ? 'active-menu-item' : undefined,
      tooltip: undefined,
      tooltipOptions: undefined
    };
    
    if (item.badge !== undefined) {
      // Use badge as a suffix in label; could be improved with custom template if needed.
      menu.label = `${item.label} ${typeof item.badge === 'number' ? '(' + item.badge + ')' : ''}`;
    }
    
    return menu;
  }

  private hasActiveItemInSection(items: NavItem[]): boolean {
    return items.some(item => {
      if (this.isActive(item)) return true;
      if (item.children) return this.hasActiveItemInSection(item.children);
      return false;
    });
  }
}
