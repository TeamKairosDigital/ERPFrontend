import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseCrudService } from './base-crud.service';
import { Product, ProductCreate } from '../models/product.models';

@Injectable({ providedIn: 'root' })
export class ProductsService extends BaseCrudService<ProductCreate, Product> {
  constructor(http: HttpClient) {
    super(http, 'https://localhost:7225/api/products');
  }
}
