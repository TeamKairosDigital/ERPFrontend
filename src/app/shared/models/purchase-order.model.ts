export enum PurchaseOrderStatus {
  Pending = 'Pending',
  Approved = 'Approved',
  Received = 'Received',
  Cancelled = 'Cancelled'
}

export interface PurchaseOrder {
  id: number;
  supplierId: number;
  orderNumber: string;
  orderDate: string;
  expectedDate?: string;
  status: PurchaseOrderStatus;
  totalAmount: number;
  notes?: string;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
  
  // Navigation properties
  supplierName?: string;
}

export interface PurchaseOrderDto {
  supplierId: number;
  orderDate: string;
  expectedDate?: string;
  status: PurchaseOrderStatus;
  totalAmount: number;
  notes?: string;
}
