export enum ProductType {
  RawMaterial = 0,
  FinishedProduct = 1,
  RawMaterialAndFinishedProduct = 2,
  Service = 3,
  BiologicalProduct = 4,
  MaterialsAndSupplies = 5
}

export interface Product {
  id: number;
  name: string;
  description?: string;
  sku?: string;
  type: ProductType;
  productClassificationId?: number;
  unitId?: number;
  price: number;
  cost: number;
  stockQuantity: number;
  minStock: number;
  isActive: boolean;
  productFamilyId?: number;
  productSubfamilyId?: number;
  warehouseId?: number;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductCreate {
  name: string;
  description?: string;
  sku?: string;
  type: ProductType;
  productClassificationId?: number;
  unitId?: number;
  price: number;
  cost: number;
  stockQuantity: number;
  minStock: number;
  isActive: boolean;
  productFamilyId?: number;
  productSubfamilyId?: number;
  warehouseId?: number;
}

export interface PagedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
