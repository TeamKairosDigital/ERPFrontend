export interface ProductClassification {
  id: number;
  name: string;
  description: string;
  showInPurchase: boolean;
  showInSales: boolean;
}
export interface ProductClassificationCreate {
  name: string;
  description: string;
  showInPurchase: boolean;
  showInSales: boolean;
}
