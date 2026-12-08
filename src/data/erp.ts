import { ErpState, ErpInventoryItem } from '../types/erp';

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

export const DEFAULT_PACKET_ITEMS: ErpInventoryItem[] = [
  { id: 'pkt-anchovy', name: 'Sun-Dried Anchovy (200g)', unit: 'pack', retailRate: 180, costRate: 115, stockQty: 24 },
  { id: 'pkt-prawns-dry', name: 'Dried Prawns Pack (150g)', unit: 'pack', retailRate: 220, costRate: 145, stockQty: 18 },
  { id: 'pkt-cleaned-prawns', name: 'Cleaned Prawns Tray (500g)', unit: 'pack', retailRate: 390, costRate: 280, stockQty: 12 },
  { id: 'pkt-fish-pickle', name: 'Malabar Fish Pickle (200g)', unit: 'pack', retailRate: 160, costRate: 95, stockQty: 20 },
];

export const INITIAL_ERP_STATE: ErpState = {
  shopName: 'Sea Yem Marine Foods',
  wholesaleShopName: 'Main Wholesale Fish Market',
  inventory: [
    { id: 'ayala', name: 'Ayala (Indian Mackerel)', unit: 'kg', retailRate: 280, costRate: 190, stockQty: 12.5 },
    { id: 'mathi', name: 'Mathi (Sardine)', unit: 'kg', retailRate: 220, costRate: 140, stockQty: 15.0 },
    { id: 'neymeen', name: 'Neymeen (King Seer)', unit: 'kg', retailRate: 950, costRate: 720, stockQty: 6.5 },
    { id: 'chemmeen', name: 'Chemmeen (Prawns)', unit: 'kg', retailRate: 520, costRate: 380, stockQty: 8.0 },
    { id: 'koonthal', name: 'Koonthal (Squid)', unit: 'kg', retailRate: 460, costRate: 320, stockQty: 5.5 },
    { id: 'karimeen', name: 'Karimeen (Pearl Spot)', unit: 'kg', retailRate: 680, costRate: 500, stockQty: 4.0 },
    ...DEFAULT_PACKET_ITEMS,
  ],
  sales: [],
  purchases: [],
  cashbook: [],
};
