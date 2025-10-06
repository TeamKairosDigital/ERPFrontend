import { Injectable } from '@angular/core';
import { NavSection, NavItem, UserContext } from '../models/navigation-item.model';
import { AuthService } from './auth.service';
import { BehaviorSubject, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { BadgeService } from './badge.service';

@Injectable({ providedIn: 'root' })
export class NavigationService {
  private sectionsSubject = new BehaviorSubject<NavSection[]>([]);
  sections$ = this.sectionsSubject.asObservable();

  constructor(private auth: AuthService, private badges: BadgeService) {
    // Recompute navigation whenever token OR badge counts change.
    combineLatest([this.auth.token$, this.badges.badges$])
      .pipe(map(([_, badgeMap]) => this.computeSections(badgeMap)))
      .subscribe(sections => this.sectionsSubject.next(sections));
  }

  private rawSections(): NavSection[] {
    return [
      { items: [ { label: 'Dashboard', route: '/dashboard', icon: 'pi pi-chart-bar', exact: true } ] },
      { label: 'Inventario', items: [
        { label: 'Productos', route: '/inventory/products', icon: 'pi pi-box', badge: 'products' },
        { label: 'Almacenes', route: '/inventory/warehouses', icon: 'pi pi-inbox' },
        { label: 'Órdenes de Compra', route: '/inventory/purchase-orders', icon: 'pi pi-shopping-cart' },
        { label: 'Proveedores', route: '/inventory/suppliers', icon: 'pi pi-users' },
        { label: 'Clasificaciones', route: '/inventory/product-classifications', icon: 'pi pi-tags' }
      ]},
      { label: 'Recursos Humanos', items: [
        { label: 'Empleados', route: '/employees', icon: 'pi pi-id-card', claims: ['employees.view'] },
        { label: 'Actividades', route: '/activities', icon: 'pi pi-calendar', claims: ['activities.view'] },
      ]},
      { label: 'Ventas', items: [
        { label: 'Clientes', route: '/customers', icon: 'pi pi-user', claims: ['customers.view'] },
        { label: 'Cotizaciones', route: '/quotes', icon: 'pi pi-file', claims: ['quotes.view'] },
        { label: 'Pedidos', route: '/orders', icon: 'pi pi-shopping-bag', claims: ['orders.view'], badge: 'orders' },
        { label: 'Ventas', route: '/sales', icon: 'pi pi-chart-line', claims: ['sales.view'] },
      ]},
      { label: 'Producción', items: [
        { 
          label: 'OP Biológico', 
          icon: 'pi pi-leaf', 
          claims: ['bioOrders.view'],
          children: [
            { label: 'Regiones/Lotes', route: '/production/bio/regions', icon: 'pi pi-map' },
            { label: 'Producto biológico', route: '/production/bio/products', icon: 'pi pi-leaf' },
            { label: 'Costos Extras', route: '/production/bio/extra-costs', icon: 'pi pi-dollar' }
          ]
        },
        { label: 'OP Industrial', route: '/production/industrial', icon: 'pi pi-cog', claims: ['industrialOrders.view'] },
        { label: 'Fórmula (BOM)', route: '/production/bom', icon: 'pi pi-sitemap', claims: ['bom.view'] },
      ]}
    ];
  }

  private allow(item: NavItem, ctx: UserContext): boolean {
    if (item.roles && !item.roles.some(r => ctx.roles.includes(r))) return false;
    if (item.claims && !item.claims.every(c => ctx.claims.includes(c))) return false;
    if (item.hideWhen && item.hideWhen(ctx)) return false;
    return true;
  }

  private filterItems(items: NavItem[], ctx: UserContext, badgeMap: Record<string, number>): NavItem[] {
    return items
      .map(i => ({
        ...i,
        badge: i.badge && badgeMap[i.badge] !== undefined ? badgeMap[i.badge] : i.badge,
        children: i.children ? this.filterItems(i.children, ctx, badgeMap) : undefined
      }))
      .filter(i => this.allow(i, ctx) && (!i.children || i.children.length > 0));
  }

  private computeSections(badgeMap: Record<string, number>): NavSection[] {
    const ctx = this.auth.getUserContext();
    return this.rawSections()
      .map(section => ({
        label: section.label,
        items: this.filterItems(section.items, ctx, badgeMap)
      }))
      .filter(section => section.items.length > 0);
  }

  getSections(): NavSection[] { return this.sectionsSubject.value; }
}
