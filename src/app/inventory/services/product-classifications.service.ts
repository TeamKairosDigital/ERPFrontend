import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseCrudService } from './base-crud.service';

export interface ProductClassification {
  id: number;
  name: string;
  description?: string;
  isActive: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductClassificationCreate {
  name: string;
  description?: string;
  isActive: boolean;
}

@Injectable({ providedIn: 'root' })
export class ProductClassificationsService extends BaseCrudService<ProductClassificationCreate, ProductClassification> {
  constructor(http: HttpClient) {
    super(http, 'https://localhost:7225/api/productclassifications');
  }
}



