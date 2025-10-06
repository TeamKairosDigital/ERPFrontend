export interface Warehouse {
  id: number;
  name: string;
  location?: string;
  type?: string;
  responsiblePerson?: string;
  isActive: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface WarehouseCreate {
  name: string;
  location?: string;
  type?: string;
  responsiblePerson?: string;
  isActive: boolean;
}
