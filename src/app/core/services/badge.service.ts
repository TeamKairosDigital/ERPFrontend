import { Injectable } from '@angular/core';
import { BehaviorSubject, interval } from 'rxjs';

// Simple badge demo service. Replace simulated updates with HTTP calls as needed.
@Injectable({ providedIn: 'root' })
export class BadgeService {
  private badgeSubject = new BehaviorSubject<Record<string, number>>({ orders: 0, products: 0 });
  badges$ = this.badgeSubject.asObservable();

  constructor() {
    // Demo updates every 30s (remove in production)
    interval(30000).subscribe(() => this.refresh());
  }

  setBadge(key: string, value: number) {
    const current = { ...this.badgeSubject.value, [key]: value };
    this.badgeSubject.next(current);
  }

  refresh() {
    const current = { ...this.badgeSubject.value };
    current['orders'] = (current['orders'] ?? 0) + Math.floor(Math.random() * 3);
    current['products'] = (current['products'] ?? 0) + Math.floor(Math.random() * 2);
    this.badgeSubject.next(current);
  }
}
