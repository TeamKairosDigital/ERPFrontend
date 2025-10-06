export enum ProductType {
  RawMaterial = 'RawMaterial',
  FinishedProduct = 'FinishedProduct',
  Service = 'Service'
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
  organizationId: string;
  createdAt: string;
  updatedAt: string;
  
  // Navigation properties
  productClassificationName?: string;
  unitName?: string;
  productFamilyName?: string;
  productSubfamilyName?: string;
}

export interface ProductDto {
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
}
