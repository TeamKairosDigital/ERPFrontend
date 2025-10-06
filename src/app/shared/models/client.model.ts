export interface Client {
  id: number;
  commercialName: string;
  clientEmail: string;
  clientPhone: string;
  clientRfc: string;
  clientAddress: string;
  isActive: boolean;
  employeeId?: number;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
  employeeName?: string;
}

export interface ClientDto {
  commercialName: string;
  clientEmail: string;
  clientPhone: string;
  clientRfc: string;
  clientAddress: string;
  isActive: boolean;
  employeeId?: number;
}
