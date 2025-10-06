import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseCrudService } from '../../../../inventory/services/base-crud.service';

export interface BiologicalPhaseStatus {
  id: number;
  name: string;
  description?: string;
  color: string;
  sortOrder: number;
  isActive: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface BiologicalPhaseStatusCreate {
  name: string;
  description?: string;
  color: string;
  sortOrder: number;
  isActive: boolean;
}

@Injectable({ providedIn: 'root' })
export class BiologicalPhaseStatusService extends BaseCrudService<BiologicalPhaseStatusCreate, BiologicalPhaseStatus> {
  constructor(http: HttpClient) {
    super(http, 'https://localhost:7225/api/biologicalphasestatuses');
  }
}
