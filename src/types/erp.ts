export type ErpTab = 'overview' | 'sales' | 'packets' | 'purchase' | 'items' | 'cashbook';

export type TimeframeFilter = 'today' | 'week' | 'month' | 'all';

export type PaymentMode = 'UPI' | 'Cash' | 'Card' | 'Credit';

export type CashType = 'income' | 'outcome';

export type CashCategory =
  | 'Car Retail Sale'
  | 'Packet Sale'
  | 'Other Income'
  | 'Wholesale Fish Purchase'
  | 'Car Fuel (Petrol/Diesel)'
  | 'Ice & Thermocol Box'
  | 'Bags & Cleaning'
  | 'Staff / Helper'
  | 'Other Expense';

export interface ErpInventoryItem {
  id: string;
  name: string;
  unit: 'kg' | 'pack';
  retailRate: number;
  costRate: number;
  stockQty: number;
}

export interface SaleRecord {
  id: string;
  invoiceNo: string;
  itemId?: string;
  itemName: string;
  quantity: number;
  unit: 'kg' | 'pack';
  rate: number;
  total: number;
  customerName: string;
  customerPhone?: string;
  paymentMode: PaymentMode;
  isPaid: boolean;
  timestamp: string; // ISO string
}

export interface PurchaseRecord {
  id: string;
  billNo: string;
  supplier: string;
  itemId?: string;
  itemName: string;
  quantity: number;
  unit: 'kg' | 'pack';
  costPerUnit: number;
  total: number;
  paymentMode: PaymentMode;
  isPaid: boolean;
  timestamp: string; // ISO string
}

export interface CashEntry {
  id: string;
  type: CashType;
  category: CashCategory;
  title: string;
  amount: number;
  paymentMode: PaymentMode;
  timestamp: string; // ISO string
  linkedId?: string;
}

export interface ErpState {
  shopName: string;
  wholesaleShopName: string;
  inventory: ErpInventoryItem[];
  sales: SaleRecord[];
  purchases: PurchaseRecord[];
  cashbook: CashEntry[];
}
