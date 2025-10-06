export interface ProductFamily {
  id: number;
  name: string;
  description?: string;
  isActive: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductFamilyDto {
  name: string;
  description?: string;
  isActive: boolean;
}
