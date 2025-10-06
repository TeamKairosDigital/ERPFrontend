export interface Unit {
  id: number;
  name: string;
  abbreviation: string;
  isActive: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface UnitDto {
  name: string;
  abbreviation: string;
  isActive: boolean;
}
