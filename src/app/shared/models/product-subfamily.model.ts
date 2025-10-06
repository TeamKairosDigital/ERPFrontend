export interface ProductSubfamily {
  id: number;
  name: string;
  description?: string;
  isActive: boolean;
  productFamilyId: number;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
  productFamilyName?: string;
}

export interface ProductSubfamilyDto {
  name: string;
  description?: string;
  isActive: boolean;
  productFamilyId: number;
}
