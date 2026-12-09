import type { ErpState } from '../types/erp';

export const WHOLESALE_SHOP_PRESETS = [
  'Main Wholesale Fish Market',
  'Harbour Wholesale Shop',
  'Coastal Ice & Fish Depot',
];

export const ROADSIDE_EXPENSE_CATEGORIES = [
  'Car Fuel (Petrol/Diesel)',
  'Ice & Thermocol Box',
  'Bags & Cleaning',
  'Staff / Helper',
  'Other Expense',
] as const;

// IDs reserved by earlier versions for the built-in sample catalog.
export const LEGACY_DEMO_ITEM_IDS = new Set([
  'ayala', 'mathi', 'neymeen', 'chemmeen', 'koonthal', 'karimeen',
  'pkt-anchovy', 'pkt-prawns-dry', 'pkt-cleaned-prawns', 'pkt-fish-pickle',
]);

export const INITIAL_ERP_STATE: ErpState = {
  shopName: 'Sea Yem Marine Foods',
  wholesaleShopName: 'Main Wholesale Fish Market',
  inventory: [],
  sales: [],
  purchases: [],
  cashbook: [],
};
