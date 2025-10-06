import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseCrudService } from '../../../../inventory/services/base-crud.service';

export interface WorkOrderEmployee {
  workOrderEmployeeId?: number;
  employeeId: number;
  unitId: number;
  quantity: number;
  unitCost: number;
  regionLotId?: number;
  materials?: WorkOrderMaterial[];
  extraCosts?: WorkOrderExtraCost[];
}

export interface WorkOrderMaterial {
  workOrderMaterialId?: number;
  productId: number;
  unitId: number;
  quantity: number;
  unitCost: number;
}

export interface WorkOrderExtraCost {
  workOrderExtraCostId?: number;
  extraCostId: number;
  unitId: number;
  quantity: number;
  unitCost: number;
}

export interface WorkOrder {
  id: number;
  date: string;
  activityId: number;
  regionLotId?: number;
  biologicalProductPhaseId: number;
  seasonStart?: string;
  seasonEnd?: string;
  totalCost: number | null;
  isActive: boolean;
  statusId: number;
  status?: {
    id: number;
    name: string;
    description?: string;
    color: string;
    sortOrder: number;
  };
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
  date: string;
  activityId: number;
  regionLotId?: number;
  biologicalProductPhaseId: number;
  seasonStart?: string;
  seasonEnd?: string;
  isActive: boolean;
  statusId: number;
  employees: WorkOrderEmployee[];
  materials: WorkOrderMaterial[];
  extraCosts: WorkOrderExtraCost[];
}

@Injectable({ providedIn: 'root' })
export class WorkOrdersService extends BaseCrudService<WorkOrderCreate, WorkOrder> {
  constructor(http: HttpClient) {
    super(http, 'https://localhost:7225/api/workorders');
  }

  getByPhaseId(phaseId: number): Observable<WorkOrder[]> {
    return this.http.get<WorkOrder[]>(`${this.baseUrl}/phase/${phaseId}`);
  }

  updateStatus(id: number, statusId: number): Observable<WorkOrder> {
    return this.http.put<WorkOrder>(`${this.baseUrl}/${id}/status`, { statusId });
  }
}
