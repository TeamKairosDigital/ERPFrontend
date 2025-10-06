import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseCrudService } from '../../../../inventory/services/base-crud.service';

export interface ExtraCost {
  id: number;
  name: string;
  description?: string;
  unitId?: number;
  unitCost: number;
  isActive: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
  unitName?: string;
}

export interface ExtraCostCreate {
  name: string;
  description?: string;
  unitId?: number;
  unitCost: number;
  isActive: boolean;
}

@Injectable({ providedIn: 'root' })
export class ExtraCostsService extends BaseCrudService<ExtraCostCreate, ExtraCost> {
  constructor(http: HttpClient) {
    super(http, 'https://localhost:7225/api/extracosts');
  }
}
