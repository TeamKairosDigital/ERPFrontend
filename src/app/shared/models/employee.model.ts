export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  employeeNumber: string;
  positionId?: number | null;
  employeeTypeId?: number | null;
  paymentPeriod: string;
  salary: number;
  hireDate: string; // ISO date
  rfc: string;
  address: string;
  isAlsoClient: boolean;
  clientId?: number | null;
  
  // Campos de cliente (opcionales)
  commercialName?: string;
  clientEmail?: string;
  clientPhone?: string;
  clientRfc?: string;
  clientAddress?: string;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
  positionName?: string;
  employeeTypeName?: string;
}