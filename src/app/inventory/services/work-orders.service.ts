import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseCrudService } from './base-crud.service';

export interface WorkOrderEmployee {
  employeeId: number;
  unitId?: number;
  quantity: number;
  unitCost: number;
  regionLotId?: number;
}

export interface WorkOrderMaterial {
  productId: number;
  unitId?: number;
  quantity: number;
  unitCost: number;
}

export interface WorkOrderExtraCost {
  extraCostId: number;
  unitId?: number;
  quantity: number;
  unitCost: number;
}

export interface WorkOrder {
  id: number;
  name: string;
  description?: string;
  orderDate: string;
  activityId: number;
  seasonStart?: string;
  seasonEnd?: string;
  regionLotId?: number;
  biologicalProductPhaseId: number;
  totalCost: number;
  isActive: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
  activityName?: string;
  regionLotName?: string;
  biologicalProductPhaseName?: string;
  employees: WorkOrderEmployee[];
  materials: WorkOrderMaterial[];
  extraCosts: WorkOrderExtraCost[];
}

export interface WorkOrderCreate {
  name: string;
  description?: string;
  orderDate: string;
  activityId: number;
  seasonStart?: string;
  seasonEnd?: string;
  regionLotId?: number;
  biologicalProductPhaseId: number;
  isActive: boolean;
  employees: WorkOrderEmployee[];
  materials: WorkOrderMaterial[];
  extraCosts: WorkOrderExtraCost[];
}

@Injectable({ providedIn: 'root' })
export class WorkOrdersService extends BaseCrudService<WorkOrderCreate, WorkOrder> {
  constructor(http: HttpClient) {
    super(http, 'https://localhost:7225/api/workorders');
  }
}
