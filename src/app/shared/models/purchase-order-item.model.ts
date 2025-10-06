export interface PurchaseOrderItem {
  id: number;
  purchaseOrderId: number;
  productId: number;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  
  // Navigation properties
  productName?: string;
  productSku?: string;
}

export interface PurchaseOrderItemDto {
  productId: number;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}
