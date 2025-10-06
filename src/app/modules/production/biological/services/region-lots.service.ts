import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseCrudService } from '../../../../inventory/services/base-crud.service';

export interface RegionLot {
  id: number;
  name: string;
  region: string;
  area: number;
  location: string;
  isActive: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface RegionLotCreate {
  name: string;
  region: string;
  area: number;
  location: string;
  isActive: boolean;
}

@Injectable({ providedIn: 'root' })
export class RegionLotsService extends BaseCrudService<RegionLotCreate, RegionLot> {
  constructor(http: HttpClient) {
    super(http, 'https://localhost:7225/api/regionlots');
  }
}
