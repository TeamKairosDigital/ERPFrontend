export interface Activity {
  id: number;
  name: string;
  description?: string;
  unitId?: number;
  unitCost: number;
  isActive: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
  unit?: {
    id: number;
    name: string;
    abbreviation: string;
  };
}

export interface ActivityDto {
  name: string;
  description?: string;
  unitId?: number;
  unitCost: number;
  isActive: boolean;
}
