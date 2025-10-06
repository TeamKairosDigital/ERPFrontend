import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseCrudService } from './base-crud.service';

export interface Unit {
  id: number;
  name: string;
  abbreviation: string;
  description?: string;
  isActive: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface UnitCreate {
  name: string;
  abbreviation: string;
  description?: string;
  isActive: boolean;
}

@Injectable({ providedIn: 'root' })
export class UnitsService extends BaseCrudService<UnitCreate, Unit> {
  constructor(http: HttpClient) {
    super(http, 'https://localhost:7225/api/units');
  }
}

