'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { ref, onValue, set } from 'firebase/database';
import {
  ErpState,
  SaleRecord,
  PurchaseRecord,
  CashEntry,
  PaymentMode,
  CashType,
  CashCategory,
  TimeframeFilter,
} from '../../types/erp';
import { INITIAL_ERP_STATE, DEFAULT_PACKET_ITEMS } from '../../data/erp';
import { getRealtimeDb } from '../../lib/firebase';

const LEGACY_STORAGE_KEY = 'seayem_retail_erp_v1';
const STORAGE_KEY = 'seayem_retail_erp_v2';
const ERP_DB_PATH = 'erp/state';

export type FirebaseSyncStatus =
  | 'connecting'
  | 'connected'
  | 'permission_denied'
  | 'offline';

function sanitizeForRealtimeDb<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj)) as T;
}

function normalizeRemoteErpState(remote: Partial<ErpState> | null): ErpState {
  if (!remote) return INITIAL_ERP_STATE;
  const inventory = Array.isArray(remote.inventory)
    ? remote.inventory
    : INITIAL_ERP_STATE.inventory;
  return {
    shopName: remote.shopName || INITIAL_ERP_STATE.shopName,
    wholesaleShopName: remote.wholesaleShopName || INITIAL_ERP_STATE.wholesaleShopName,
    inventory,
    sales: Array.isArray(remote.sales) ? remote.sales : [],
    purchases: Array.isArray(remote.purchases) ? remote.purchases : [],
    cashbook: Array.isArray(remote.cashbook) ? remote.cashbook : [],
  };
}

export const formatINR = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatShortTime = (iso: string): string => {
  const date = new Date(iso);
  const now = new Date();
  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  const timeStr = date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  if (isToday) return `Today, ${timeStr}`;

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday =
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear();

  if (isYesterday) return `Yesterday, ${timeStr}`;

  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) + `, ${timeStr}`;
};

export const isWithinTimeframe = (iso: string, timeframe: TimeframeFilter): boolean => {
  if (timeframe === 'all') return true;
  const date = new Date(iso);
  const now = new Date();

  if (timeframe === 'today') {
    return (
      date.getDate() === now.getDate() &&
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    );
  }

  const diffMs = now.getTime() - date.getTime();
  const days = timeframe === 'week' ? 7 : 30;
  return diffMs <= days * 24 * 60 * 60 * 1000;
};

export function useErpStore() {
  const [state, setState] = useState<ErpState>(INITIAL_ERP_STATE);
  const [isHydrated, setIsHydrated] = useState(false);
  const [firebaseStatus, setFirebaseStatus] = useState<FirebaseSyncStatus>('connecting');
  const stateRef = useRef<ErpState>(INITIAL_ERP_STATE);

  // Hydrate offline cache first, then subscribe to live Firebase Realtime Database
  useEffect(() => {
    let initialState = INITIAL_ERP_STATE;
    try {
      const rawV2 = localStorage.getItem(STORAGE_KEY);
      if (rawV2) {
        const parsed = JSON.parse(rawV2) as ErpState;
        if (parsed && Array.isArray(parsed.sales) && Array.isArray(parsed.cashbook)) {
          const hasPackets = parsed.inventory?.some((item) => item.unit === 'pack');
          initialState = {
            ...parsed,
            inventory: hasPackets
              ? parsed.inventory
              : [...(parsed.inventory || []), ...DEFAULT_PACKET_ITEMS],
          };
        }
      } else {
        const rawV1 = localStorage.getItem(LEGACY_STORAGE_KEY);
        if (rawV1) {
          const parsedV1 = JSON.parse(rawV1) as ErpState;
          if (parsedV1 && Array.isArray(parsedV1.inventory)) {
            const hasPackets = parsedV1.inventory.some((item) => item.unit === 'pack');
            initialState = {
              ...INITIAL_ERP_STATE,
              shopName: parsedV1.shopName || INITIAL_ERP_STATE.shopName,
              wholesaleShopName: parsedV1.wholesaleShopName || INITIAL_ERP_STATE.wholesaleShopName,
              inventory: hasPackets
                ? parsedV1.inventory
                : [...parsedV1.inventory, ...DEFAULT_PACKET_ITEMS],
              sales: [],
              purchases: [],
              cashbook: [],
            };
          }
        }
      }
    } catch {
      // Fallback to initial seed state if localStorage is unavailable or malformed
    }

    stateRef.current = initialState;
    setState(initialState);
    setIsHydrated(true);

    const db = getRealtimeDb();
    if (!db) {
      setFirebaseStatus('offline');
      return;
    }

    const erpRef = ref(db, ERP_DB_PATH);
    const unsubscribe = onValue(
      erpRef,
      (snapshot) => {
        setFirebaseStatus('connected');
        const val = snapshot.val() as Partial<ErpState> | null;
        if (val === null) {
          set(erpRef, sanitizeForRealtimeDb(stateRef.current)).catch((err) => {
            const msg = String(err?.code || err?.message || '');
            setFirebaseStatus(/permission/i.test(msg) ? 'permission_denied' : 'offline');
          });
          return;
        }
        const normalized = normalizeRemoteErpState(val);
        stateRef.current = normalized;
        setState(normalized);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
        } catch {
          // Ignore storage quota errors
        }
      },
      (err) => {
        const msg = String((err as { code?: string; message?: string })?.code || err?.message || '');
        setFirebaseStatus(/permission/i.test(msg) ? 'permission_denied' : 'offline');
      }
    );

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, isHydrated]);

  const commitAndSync = useCallback((updater: (prev: ErpState) => ErpState) => {
    const next = updater(stateRef.current);
    stateRef.current = next;
    setState(next);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }

    const db = getRealtimeDb();
    if (db) {
      set(ref(db, ERP_DB_PATH), sanitizeForRealtimeDb(next))
        .then(() => {
          setFirebaseStatus('connected');
        })
        .catch((err) => {
          const msg = String(err?.code || err?.message || '');
          setFirebaseStatus(/permission/i.test(msg) ? 'permission_denied' : 'offline');
        });
    }
  }, []);

  const addSale = useCallback(
    (payload: {
      itemId?: string;
      itemName: string;
      quantity: number;
      unit: 'kg' | 'pack';
      rate: number;
      finalTotal?: number;
      customerName: string;
      paymentMode: PaymentMode;
    }) => {
      const id = `sale-${Date.now()}`;
      const isPacket = payload.unit === 'pack';
      const invoiceNo = `${isPacket ? 'PK' : 'SY'}-${105 + Math.floor(Math.random() * 890)}`;
      const total = Math.round(
        payload.finalTotal !== undefined ? payload.finalTotal : payload.quantity * payload.rate
      );
      const isPaid = payload.paymentMode !== 'Credit';
      const timestamp = new Date().toISOString();

      const newSale: SaleRecord = {
        id,
        invoiceNo,
        itemId: payload.itemId,
        itemName: payload.itemName,
        quantity: payload.quantity,
        unit: payload.unit,
        rate: payload.rate,
        total,
        customerName: payload.customerName.trim() || 'Roadside Customer',
        paymentMode: payload.paymentMode,
        isPaid,
        timestamp,
      };

      const newCash: CashEntry | null = isPaid
        ? {
            id: `cash-${Date.now()}`,
            type: 'income',
            category: isPacket ? 'Packet Sale' : 'Car Retail Sale',
            title: `${invoiceNo} • ${payload.itemName} (${payload.quantity} ${payload.unit})`,
            amount: total,
            paymentMode: payload.paymentMode,
            timestamp,
            linkedId: id,
          }
        : null;

      commitAndSync((prev) => ({
        ...prev,
        inventory: prev.inventory.map((inv) =>
          inv.id === payload.itemId
            ? { ...inv, stockQty: Math.max(0, Number((inv.stockQty - payload.quantity).toFixed(2))) }
            : inv
        ),
        sales: [newSale, ...prev.sales],
        cashbook: newCash ? [newCash, ...prev.cashbook] : prev.cashbook,
      }));
    },
    [commitAndSync]
  );

  const markSalePaid = useCallback(
    (saleId: string, mode: PaymentMode = 'UPI') => {
      commitAndSync((prev) => {
        const target = prev.sales.find((s) => s.id === saleId);
        if (!target || target.isPaid) return prev;

        const newCash: CashEntry = {
          id: `cash-${Date.now()}`,
          type: 'income',
          category: target.unit === 'pack' ? 'Packet Sale' : 'Car Retail Sale',
          title: `${target.invoiceNo} • ${target.itemName} (${target.customerName})`,
          amount: target.total,
          paymentMode: mode,
          timestamp: new Date().toISOString(),
          linkedId: target.id,
        };

        return {
          ...prev,
          sales: prev.sales.map((s) =>
            s.id === saleId ? { ...s, isPaid: true, paymentMode: mode } : s
          ),
          cashbook: [newCash, ...prev.cashbook],
        };
      });
    },
    [commitAndSync]
  );

  const deleteSale = useCallback(
    (saleId: string) => {
      commitAndSync((prev) => {
        const target = prev.sales.find((s) => s.id === saleId);
        return {
          ...prev,
          inventory:
            target?.itemId
              ? prev.inventory.map((inv) =>
                  inv.id === target.itemId
                    ? { ...inv, stockQty: Number((inv.stockQty + target.quantity).toFixed(2)) }
                    : inv
                )
              : prev.inventory,
          sales: prev.sales.filter((s) => s.id !== saleId),
          cashbook: prev.cashbook.filter((c) => c.linkedId !== saleId),
        };
      });
    },
    [commitAndSync]
  );

  const addPurchase = useCallback(
    (payload: {
      supplier: string;
      itemId?: string;
      itemName: string;
      quantity: number;
      unit: 'kg' | 'pack';
      costPerUnit: number;
      retailRate?: number;
      paymentMode: PaymentMode;
      isPaid: boolean;
    }) => {
      const id = `pur-${Date.now()}`;
      const billNo = `WS-${100 + Math.floor(Math.random() * 899)}`;
      const total = Math.round(payload.quantity * payload.costPerUnit);
      const timestamp = new Date().toISOString();
      const resolvedItemId = payload.itemId || `fish-${Date.now()}`;

      const newPurchase: PurchaseRecord = {
        id,
        billNo,
        supplier: payload.supplier.trim() || 'Main Wholesale Fish Market',
        itemId: resolvedItemId,
        itemName: payload.itemName,
        quantity: payload.quantity,
        unit: payload.unit,
        costPerUnit: payload.costPerUnit,
        total,
        paymentMode: payload.isPaid ? payload.paymentMode : 'Credit',
        isPaid: payload.isPaid,
        timestamp,
      };

      const newCash: CashEntry | null = payload.isPaid
        ? {
            id: `cash-${Date.now()}`,
            type: 'outcome',
            category: 'Wholesale Fish Purchase',
            title: `${billNo} • ${payload.itemName} ${payload.quantity}${payload.unit} (${newPurchase.supplier})`,
            amount: total,
            paymentMode: payload.paymentMode,
            timestamp,
            linkedId: id,
          }
        : null;

      commitAndSync((prev) => {
        const exists = prev.inventory.some((inv) => inv.id === resolvedItemId);
        const updatedInventory = exists
          ? prev.inventory.map((inv) =>
              inv.id === resolvedItemId
                ? {
                    ...inv,
                    costRate: payload.costPerUnit,
                    stockQty: Number((inv.stockQty + payload.quantity).toFixed(2)),
                  }
                : inv
            )
          : [
              {
                id: resolvedItemId,
                name: payload.itemName,
                unit: payload.unit,
                costRate: payload.costPerUnit,
                retailRate: payload.retailRate || Math.round(payload.costPerUnit * 1.35),
                stockQty: payload.quantity,
              },
              ...prev.inventory,
            ];

        return {
          ...prev,
          wholesaleShopName: newPurchase.supplier,
          inventory: updatedInventory,
          purchases: [newPurchase, ...prev.purchases],
          cashbook: newCash ? [newCash, ...prev.cashbook] : prev.cashbook,
        };
      });
    },
    [commitAndSync]
  );

  const markPurchasePaid = useCallback(
    (purchaseId: string, mode: PaymentMode = 'UPI') => {
      commitAndSync((prev) => {
        const target = prev.purchases.find((p) => p.id === purchaseId);
        if (!target || target.isPaid) return prev;

        const newCash: CashEntry = {
          id: `cash-${Date.now()}`,
          type: 'outcome',
          category: 'Wholesale Fish Purchase',
          title: `${target.billNo} • ${target.itemName} ${target.quantity}${target.unit} (${target.supplier})`,
          amount: target.total,
          paymentMode: mode,
          timestamp: new Date().toISOString(),
          linkedId: target.id,
        };

        return {
          ...prev,
          purchases: prev.purchases.map((p) =>
            p.id === purchaseId ? { ...p, isPaid: true, paymentMode: mode } : p
          ),
          cashbook: [newCash, ...prev.cashbook],
        };
      });
    },
    [commitAndSync]
  );

  const deletePurchase = useCallback(
    (purchaseId: string) => {
      commitAndSync((prev) => {
        const target = prev.purchases.find((p) => p.id === purchaseId);
        return {
          ...prev,
          inventory:
            target?.itemId
              ? prev.inventory.map((inv) =>
                  inv.id === target.itemId
                    ? {
                        ...inv,
                        stockQty: Math.max(0, Number((inv.stockQty - target.quantity).toFixed(2))),
                      }
                    : inv
                )
              : prev.inventory,
          purchases: prev.purchases.filter((p) => p.id !== purchaseId),
          cashbook: prev.cashbook.filter((c) => c.linkedId !== purchaseId),
        };
      });
    },
    [commitAndSync]
  );

  const addCashEntry = useCallback(
    (payload: {
      type: CashType;
      category: CashCategory;
      title: string;
      amount: number;
      paymentMode: PaymentMode;
    }) => {
      const newEntry: CashEntry = {
        id: `cash-${Date.now()}`,
        type: payload.type,
        category: payload.category,
        title: payload.title.trim(),
        amount: Math.round(payload.amount),
        paymentMode: payload.paymentMode,
        timestamp: new Date().toISOString(),
      };

      commitAndSync((prev) => ({
        ...prev,
        cashbook: [newEntry, ...prev.cashbook],
      }));
    },
    [commitAndSync]
  );

  const deleteCashEntry = useCallback(
    (cashId: string) => {
      commitAndSync((prev) => ({
        ...prev,
        cashbook: prev.cashbook.filter((c) => c.id !== cashId),
      }));
    },
    [commitAndSync]
  );

  const updateStockQty = useCallback(
    (itemId: string, nextQty: number) => {
      commitAndSync((prev) => ({
        ...prev,
        inventory: prev.inventory.map((inv) =>
          inv.id === itemId ? { ...inv, stockQty: Math.max(0, Number(nextQty.toFixed(2))) } : inv
        ),
      }));
    },
    [commitAndSync]
  );

  const addInventoryItem = useCallback(
    (payload: {
      name: string;
      unit: 'kg' | 'pack';
      retailRate: number;
      costRate: number;
      stockQty: number;
    }) => {
      const cleanName = payload.name.trim();
      if (!cleanName) return;
      const newItem = {
        id: `item-${Date.now()}`,
        name: cleanName,
        unit: payload.unit,
        retailRate: Math.max(0, Math.round(payload.retailRate)),
        costRate: Math.max(0, Math.round(payload.costRate)),
        stockQty: Math.max(0, Number(payload.stockQty.toFixed(2))),
      };
      commitAndSync((prev) => ({
        ...prev,
        inventory: [newItem, ...prev.inventory],
      }));
    },
    [commitAndSync]
  );

  const updateInventoryItem = useCallback(
    (
      itemId: string,
      updates: {
        name: string;
        unit: 'kg' | 'pack';
        retailRate: number;
        costRate: number;
        stockQty: number;
      }
    ) => {
      const cleanName = updates.name.trim();
      if (!cleanName) return;
      commitAndSync((prev) => ({
        ...prev,
        inventory: prev.inventory.map((inv) =>
          inv.id === itemId
            ? {
                ...inv,
                name: cleanName,
                unit: updates.unit,
                retailRate: Math.max(0, Math.round(updates.retailRate)),
                costRate: Math.max(0, Math.round(updates.costRate)),
                stockQty: Math.max(0, Number(updates.stockQty.toFixed(2))),
              }
            : inv
        ),
      }));
    },
    [commitAndSync]
  );

  const deleteInventoryItem = useCallback(
    (itemId: string) => {
      commitAndSync((prev) => ({
        ...prev,
        inventory: prev.inventory.filter((inv) => inv.id !== itemId),
      }));
    },
    [commitAndSync]
  );

  const resetDemoData = useCallback(() => {
    commitAndSync(() => INITIAL_ERP_STATE);
  }, [commitAndSync]);

  return {
    state,
    isHydrated,
    firebaseStatus,
    addSale,
    markSalePaid,
    deleteSale,
    addPurchase,
    markPurchasePaid,
    deletePurchase,
    addCashEntry,
    deleteCashEntry,
    updateStockQty,
    addInventoryItem,
    updateInventoryItem,
    deleteInventoryItem,
    resetDemoData,
  };
}
