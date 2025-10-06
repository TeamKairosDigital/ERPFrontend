export interface Position {
  id: number;
  name: string;
  suggestedSalary: number;
  description?: string;
  isActive: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface PositionDto {
  name: string;
  suggestedSalary: number;
  description?: string;
}
