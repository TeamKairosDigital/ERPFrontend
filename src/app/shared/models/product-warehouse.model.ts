export interface ProductWarehouse {
  id: number;
  productId: number;
  warehouseId: number;
  quantity: number;
  
  // Navigation properties
  productName?: string;
  warehouseName?: string;
}

export interface ProductWarehouseDto {
  productId: number;
  warehouseId: number;
  quantity: number;
}
