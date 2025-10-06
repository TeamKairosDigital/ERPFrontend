export enum PurchaseOrderStatus {
  Draft = 0,
  Pending = 1,
  Approved = 2,
  Received = 3,
  Cancelled = 4
}

export interface PurchaseOrderLine {
  id?: number;
  productId: number;
  productName?: string;
  quantity: number;
  unitPrice: number;
  lineTotal?: number;
  unit: number;
}

export interface PurchaseOrder {
  id: number;
  orderNumber: string;
  supplierId: number;
  supplierName?: string;
  orderDate: string;
  expectedDate?: string;
  notes: string;
  status: PurchaseOrderStatus;
  total: number;
  lines: PurchaseOrderLine[];
}

export interface PurchaseOrderCreate {
  orderNumber: string;
  supplierId: number;
  orderDate: string;
  expectedDate?: string;
  notes: string;
  status: PurchaseOrderStatus;
  lines: PurchaseOrderLine[];
}

export interface PurchaseOrderUpdate extends PurchaseOrderCreate {
  id: number;
}
