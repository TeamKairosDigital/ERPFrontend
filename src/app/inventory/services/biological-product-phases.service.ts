import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseCrudService } from './base-crud.service';

export interface BiologicalProductPhase {
  id: number;
  name: string;
  description?: string;
  phaseDate?: string;
  productId: number;
  isDefault: boolean;
  isActive: boolean;
  totalCost: number;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
  productName?: string;
}

export interface BiologicalProductPhaseCreate {
  name: string;
  description?: string;
  phaseDate?: string;
  productId: number;
  isDefault: boolean;
  isActive: boolean;
}

@Injectable({ providedIn: 'root' })
export class BiologicalProductPhasesService extends BaseCrudService<BiologicalProductPhaseCreate, BiologicalProductPhase> {
  constructor(http: HttpClient) {
    super(http, 'https://localhost:7225/api/biologicalproductphases');
  }

  getByProductId(productId: number): Observable<BiologicalProductPhase[]> {
    return this.http.get<BiologicalProductPhase[]>(`${this.baseUrl}/product/${productId}`);
  }
}
