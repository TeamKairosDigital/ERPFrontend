export interface ProductClassification {
  id: number;
  name: string;
  description?: string;
  showInPurchases: boolean;
  showInSales: boolean;
  isActive: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductClassificationDto {
  name: string;
  description?: string;
  showInPurchases: boolean;
  showInSales: boolean;
  isActive: boolean;
}
