export interface EmployeeType {
  id: number;
  name: string;
  description?: string;
  isActive: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface EmployeeTypeDto {
  name: string;
  description?: string;
}
