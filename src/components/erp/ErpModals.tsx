'use client';

import React, { useState, useEffect, useId, useMemo, useRef } from 'react';
import { X, ArrowDownLeft, ArrowUpRight, ShoppingBag, Anchor, Package, Pencil, Trash2, Plus } from 'lucide-react';
import {
  ErpInventoryItem,
  PaymentMode,
  SaleRecord,
  CashType,
  CashCategory,
} from '../../types/erp';
import { WHOLESALE_SHOP_PRESETS, ROADSIDE_EXPENSE_CATEGORIES } from '../../data/erp';
import { formatINR } from './useErpStore';
import { getErpTheme } from './erpTheme';
import { normalizeCustomerPhone, saleReceiptUrl } from './saleReceipt';

export type ActiveErpModal = 'sale' | 'packet' | 'purchase' | 'cash' | 'item' | null;

interface ErpModalsProps {
  isDark: boolean;
  activeModal: ActiveErpModal;
  initialCashType?: CashType;
  preselectedItemId?: string;
  defaultWholesaleShop?: string;
  onClose: () => void;
  inventory: ErpInventoryItem[];
  onAddSale: (payload: {
    itemId?: string;
    itemName: string;
    quantity: number;
    unit: 'kg' | 'pack';
    rate: number;
    finalTotal?: number;
    customerName: string;
    customerPhone?: string;
    paymentMode: PaymentMode;
  }) => SaleRecord;
  onAddPurchase: (payload: {
    supplier: string;
    itemId?: string;
    itemName: string;
    quantity: number;
    unit: 'kg' | 'pack';
    costPerUnit: number;
    retailRate?: number;
    paymentMode: PaymentMode;
    isPaid: boolean;
  }) => void;
  onAddCashEntry: (payload: {
    type: CashType;
    category: CashCategory;
    title: string;
    amount: number;
    paymentMode: PaymentMode;
  }) => void;
  onAddInventoryItem: (payload: {
    name: string;
    unit: 'kg' | 'pack';
    retailRate: number;
    costRate: number;
    stockQty: number;
  }) => void;
  onUpdateInventoryItem: (
    itemId: string,
    updates: {
      name: string;
      unit: 'kg' | 'pack';
      retailRate: number;
      costRate: number;
      stockQty: number;
    }
  ) => void;
  onDeleteInventoryItem: (itemId: string) => void;
}

export const ErpModals: React.FC<ErpModalsProps> = ({
  isDark,
  activeModal,
  initialCashType = 'outcome',
  preselectedItemId,
  defaultWholesaleShop = WHOLESALE_SHOP_PRESETS[0],
  onClose,
  inventory,
  onAddSale,
  onAddPurchase,
  onAddCashEntry,
  onAddInventoryItem,
  onUpdateInventoryItem,
  onDeleteInventoryItem,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();
  const saleFieldPrefix = useId();
  const t = getErpTheme(isDark);
  const looseInventory = useMemo(() => inventory.filter((i) => i.unit === 'kg'), [inventory]);
  const packetInventory = useMemo(() => inventory.filter((i) => i.unit === 'pack'), [inventory]);

  // Sale / Packet Form State
  const [selectedSaleItemId, setSelectedSaleItemId] = useState<string>(inventory[0]?.id || 'custom');
  const [customSaleName, setCustomSaleName] = useState('');
  const [saleQty, setSaleQty] = useState('1');
  const [saleUnit, setSaleUnit] = useState<'kg' | 'pack'>('kg');
  const [saleRate, setSaleRate] = useState(String(inventory[0]?.retailRate || 280));
  const [finalTotalOverride, setFinalTotalOverride] = useState<string>('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [savedReceiptUrl, setSavedReceiptUrl] = useState<string>();
  const [salePayment, setSalePayment] = useState<PaymentMode>('Cash');

  // Purchase Form State
  const [supplier, setSupplier] = useState(defaultWholesaleShop);
  const [selectedPurItemId, setSelectedPurItemId] = useState<string>(inventory[0]?.id || 'custom');
  const [customPurName, setCustomPurName] = useState('');
  const [purQty, setPurQty] = useState('10');
  const [purUnit, setPurUnit] = useState<'kg' | 'pack'>(inventory[0]?.unit || 'kg');
  const [purRate, setPurRate] = useState(String(inventory[0]?.costRate || 190));
  const [purSellRate, setPurSellRate] = useState(String(inventory[0]?.retailRate || 280));
  const [purPaid, setPurPaid] = useState(true);
  const [purPayment, setPurPayment] = useState<PaymentMode>('Cash');

  // Cash Form State
  const [cashType, setCashType] = useState<CashType>(initialCashType);
  const [cashCategory, setCashCategory] = useState<CashCategory>(
    initialCashType === 'income' ? 'Other Income' : 'Car Fuel (Petrol/Diesel)'
  );
  const [cashTitle, setCashTitle] = useState('');
  const [cashAmount, setCashAmount] = useState('');
  const [cashPayment, setCashPayment] = useState<PaymentMode>('Cash');

  // Product Item Add / Edit Form State
  const editingItem = useMemo(
    () => (activeModal === 'item' && preselectedItemId ? inventory.find((i) => i.id === preselectedItemId) || null : null),
    [activeModal, preselectedItemId, inventory]
  );
  const [itemName, setItemName] = useState('');
  const [itemUnit, setItemUnit] = useState<'kg' | 'pack'>('kg');
  const [itemRetailRate, setItemRetailRate] = useState('');
  const [itemCostRate, setItemCostRate] = useState('');
  const [itemStockQty, setItemStockQty] = useState('');
  const [confirmDeleteItem, setConfirmDeleteItem] = useState(false);

  useEffect(() => {
    if (activeModal !== 'sale') {
      setCustomerPhone('');
      setPhoneError('');
      setSavedReceiptUrl(undefined);
    }
  }, [activeModal]);

  // Sync preselected item when opening sale or packet modal
  useEffect(() => {
    if (activeModal === 'sale') {
      const targetId = looseInventory.find((item) => item.id === preselectedItemId)?.id
        ?? looseInventory[0]?.id ?? 'custom';
      setSelectedSaleItemId(targetId);
      const match = inventory.find((i) => i.id === targetId);
      setSaleUnit(match?.unit || 'kg');
      setSaleRate(String(match?.retailRate || 280));
      setSaleQty('1');
      setFinalTotalOverride('');
    }
    if (activeModal === 'packet') {
      const targetId = packetInventory.find((item) => item.id === preselectedItemId)?.id
        ?? packetInventory[0]?.id ?? 'custom';
      setSelectedSaleItemId(targetId);
      const match = inventory.find((i) => i.id === targetId);
      setSaleUnit('pack');
      setSaleRate(String(match?.retailRate || 180));
      setSaleQty('1');
      setFinalTotalOverride('');
    }
    if (activeModal === 'purchase') {
      setSupplier(defaultWholesaleShop);
    }
    if (activeModal === 'cash') {
      setCashType(initialCashType);
      setCashCategory(
        initialCashType === 'income' ? 'Other Income' : 'Car Fuel (Petrol/Diesel)'
      );
    }
    if (activeModal === 'item') {
      const target =
        preselectedItemId && preselectedItemId !== '__new_pack__'
          ? inventory.find((i) => i.id === preselectedItemId)
          : null;
      if (target) {
        setItemName(target.name);
        setItemUnit(target.unit);
        setItemRetailRate(String(target.retailRate));
        setItemCostRate(String(target.costRate));
        setItemStockQty(String(target.stockQty));
      } else {
        setItemName('');
        setItemUnit(preselectedItemId === '__new_pack__' ? 'pack' : 'kg');
        setItemRetailRate('');
        setItemCostRate('');
        setItemStockQty('10');
      }
      setConfirmDeleteItem(false);
    }
  }, [
    activeModal,
    preselectedItemId,
    defaultWholesaleShop,
    initialCashType,
    inventory,
    looseInventory,
    packetInventory,
  ]);

  const handleSaleItemSelect = (id: string) => {
    setSelectedSaleItemId(id);
    setFinalTotalOverride('');
    const match = inventory.find((i) => i.id === id);
    if (match) {
      setSaleUnit(match.unit);
      setSaleRate(String(match.retailRate));
    } else if (activeModal === 'packet') {
      setSaleUnit('pack');
    } else {
      setSaleUnit('kg');
    }
  };

  const handlePurItemSelect = (id: string) => {
    setSelectedPurItemId(id);
    const match = inventory.find((i) => i.id === id);
    if (match) {
      setPurUnit(match.unit);
      setPurRate(String(match.costRate));
      setPurSellRate(String(match.retailRate));
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!activeModal || !dialog) return;

    dialog.showModal();
    return () => dialog.close();
  }, [activeModal]);

  if (!activeModal) return null;

  const isPacketModal = activeModal === 'packet';
  const isSaleOrPacket = activeModal === 'sale' || isPacketModal;
  const activeSaleInventory = isPacketModal ? packetInventory : looseInventory;

  const computedSaleTotal = Math.round((parseFloat(saleQty) || 0) * (parseFloat(saleRate) || 0));
  const effectiveSaleTotal =
    finalTotalOverride.trim() !== '' ? Math.round(parseFloat(finalTotalOverride) || 0) : computedSaleTotal;

  const submitSale = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = parseFloat(saleQty) || 0;
    const rate = parseFloat(saleRate) || 0;
    const match = inventory.find((i) => i.id === selectedSaleItemId);
    const itemName = match
      ? match.name
      : customSaleName.trim() || (isPacketModal ? 'Fish Packet' : 'Fresh Catch');
    if (qty <= 0 || effectiveSaleTotal <= 0) return;

    const phone = activeModal === 'sale' ? customerPhone.trim() : '';
    const normalizedPhone = normalizeCustomerPhone(phone);
    if (phone && !normalizedPhone) {
      setPhoneError('Enter a 10-digit Indian mobile number or include the country code with +.');
      return;
    }

    const sale = onAddSale({
      itemId: match?.id,
      itemName,
      quantity: qty,
      unit: isPacketModal ? 'pack' : saleUnit,
      rate,
      finalTotal: effectiveSaleTotal,
      customerName,
      customerPhone: normalizedPhone,
      paymentMode: salePayment,
    });
    setCustomerName('');
    setCustomerPhone('');
    setPhoneError('');
    setCustomSaleName('');
    setFinalTotalOverride('');
    const receiptUrl = saleReceiptUrl(sale);
    if (receiptUrl) {
      setSavedReceiptUrl(receiptUrl);
    } else {
      onClose();
    }
  };

  const submitPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = parseFloat(purQty) || 0;
    const costPerUnit = parseFloat(purRate) || 0;
    const sellRate = parseFloat(purSellRate) || Math.round(costPerUnit * 1.35);
    const match = inventory.find((i) => i.id === selectedPurItemId);
    const itemName = match ? match.name : customPurName.trim() || 'Fresh Fish Lot';
    if (qty <= 0 || costPerUnit <= 0) return;

    onAddPurchase({
      supplier,
      itemId: match?.id,
      itemName,
      quantity: qty,
      unit: purUnit,
      costPerUnit,
      retailRate: sellRate,
      paymentMode: purPayment,
      isPaid: purPaid,
    });
    setCustomPurName('');
    onClose();
  };

  const submitCash = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(cashAmount) || 0;
    if (!cashTitle.trim() || amt <= 0) return;

    onAddCashEntry({
      type: cashType,
      category: cashCategory,
      title: cashTitle,
      amount: amt,
      paymentMode: cashPayment,
    });
    setCashTitle('');
    setCashAmount('');
    onClose();
  };

  const submitItem = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = itemName.trim();
    const retail = parseFloat(itemRetailRate) || 0;
    const cost = parseFloat(itemCostRate) || 0;
    const stock = parseFloat(itemStockQty) || 0;
    if (!cleanName || retail <= 0) return;

    if (editingItem) {
      onUpdateInventoryItem(editingItem.id, {
        name: cleanName,
        unit: itemUnit,
        retailRate: retail,
        costRate: cost,
        stockQty: stock,
      });
    } else {
      onAddInventoryItem({
        name: cleanName,
        unit: itemUnit,
        retailRate: retail,
        costRate: cost,
        stockQty: stock,
      });
    }
    setConfirmDeleteItem(false);
    onClose();
  };

  const purTotal = Math.round((parseFloat(purQty) || 0) * (parseFloat(purRate) || 0));

  const modalInputCls = isDark
    ? 'w-full h-11 px-3 rounded-xl border border-white/[0.1] bg-[#0B0B0D] text-sm text-[#F5F0E6] placeholder:text-[#9E9990]/50 focus:outline-none focus:ring-1 focus:ring-[#E2B866]'
    : 'w-full h-11 px-3 rounded-xl border border-[#00629B]/15 bg-[#F3F8FC] text-sm text-[#0B253A] placeholder:text-[#5A748A]/60 focus:outline-none focus:ring-2 focus:ring-[#00629B]/35';

  const pillSelected = isDark
    ? 'bg-gradient-to-tl from-[#B68938] to-[#F2D591] text-[#09090B] border-transparent font-bold'
    : 'bg-[#00629B] text-white border-[#00629B] font-semibold';

  const pillUnselected = isDark
    ? 'bg-[#0B0B0D] text-[#9E9990] border-white/[0.1] hover:text-[#F5F0E6]'
    : 'bg-[#F3F8FC] text-[#5A748A] border-[#00629B]/10 hover:text-[#0B253A]';

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={dialogTitleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className={`fixed inset-0 m-0 h-full w-full max-h-none max-w-none open:flex items-end sm:items-center justify-center backdrop:bg-transparent backdrop-blur-sm p-0 sm:p-4 ${
        isDark ? 'bg-black/75' : 'bg-[#002842]/45'
      }`}
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div
        className={`relative z-10 w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl shadow-2xl max-h-[92vh] overflow-y-auto ${
          isDark
            ? 'bg-[#141519] text-[#F5F0E6] border border-[#E2B866]/20'
            : 'bg-white text-[#0B253A] border border-[#00629B]/15'
        }`}
      >
        {/* Header */}
        <div
          className={`sticky top-0 backdrop-blur-md px-5 py-4 border-b flex items-center justify-between ${
            isDark
              ? 'bg-[#141519]/95 border-white/[0.08]'
              : 'bg-white/95 border-slate-100'
          }`}
        >
          <div className="flex items-center gap-2.5">
            {activeModal === 'sale' && (
              <span className={t.iconBadge}>
                <ShoppingBag className="w-4 h-4" />
              </span>
            )}
            {activeModal === 'packet' && (
              <span className={t.iconBadge}>
                <Package className="w-4 h-4" />
              </span>
            )}
            {activeModal === 'purchase' && (
              <span className={t.iconBadge}>
                <Anchor className="w-4 h-4" />
              </span>
            )}
            {activeModal === 'item' && (
              <span className={t.iconBadge}>
                {editingItem ? <Pencil className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            )}
            {activeModal === 'cash' && (
              <span
                className={
                  cashType === 'income'
                    ? t.iconBadge
                    : `w-9 h-9 rounded-xl flex items-center justify-center shadow-sm ${t.outcomeIconBg}`
                }
              >
                {cashType === 'income' ? (
                  <ArrowDownLeft className="w-4 h-4" />
                ) : (
                  <ArrowUpRight className="w-4 h-4" />
                )}
              </span>
            )}
            <div>
              <h3 id={dialogTitleId} className={`font-bold text-base leading-tight ${t.heading}`}>
                {activeModal === 'sale' && (savedReceiptUrl ? 'Sale recorded' : 'Car Roadside Sale')}
                {activeModal === 'packet' && 'Packet Sale'}
                {activeModal === 'purchase' && 'Buy from Wholesale Shop'}
                {activeModal === 'item' && (editingItem ? 'Edit Fish / Packet Item' : 'Add New Product Item')}
                {activeModal === 'cash' && 'Record Income / Outcome'}
              </h3>
              <p className={`text-xs ${t.muted}`}>
                {activeModal === 'sale' && !savedReceiptUrl && 'Deducts car kg stock & logs income'}
                {activeModal === 'packet' && 'Deducts packet stock & logs income'}
                {activeModal === 'purchase' && 'Loads fish/packets into car & logs bill'}
                {activeModal === 'item' &&
                  (editingItem
                    ? 'Update item name, rate, cost & live stock'
                    : 'Add fish or packet item to live ERP catalog')}
                {activeModal === 'cash' && 'Car fuel, ice, bags & daily cash'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className={`p-2 rounded-full transition-colors ${t.muted} ${t.hoverRow}`}
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {activeModal === 'sale' && savedReceiptUrl && (
          <div className="p-5 space-y-4">
            <p className={`text-sm ${t.muted}`} role="status">
              Open WhatsApp to review and send the receipt.
            </p>
            <div className="flex flex-wrap justify-end gap-2">
              <button type="button" onClick={onClose} className={`px-4 h-10 rounded-xl text-sm border ${pillUnselected}`}>
                Done
              </button>
              <a
                href={savedReceiptUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center px-4 h-10 rounded-xl text-sm ${t.primaryBtn}`}
              >
                Open WhatsApp
              </a>
            </div>
          </div>
        )}

        {/* CAR SALE OR PACKET SALE FORM */}
        {isSaleOrPacket && !savedReceiptUrl && (
          <form onSubmit={submitSale} className="p-5 space-y-4">
            <div>
              <label htmlFor={`${saleFieldPrefix}-item`} className={`block text-xs font-semibold mb-1.5 ${t.muted}`}>
                {isPacketModal ? 'Select Packet Item' : 'Fish in Car'}
              </label>
              <select
                id={`${saleFieldPrefix}-item`}
                value={selectedSaleItemId}
                onChange={(e) => handleSaleItemSelect(e.target.value)}
                className={modalInputCls}
              >
                {activeSaleInventory.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.stockQty} {item.unit} left)
                  </option>
                ))}
                <option value="custom">
                  {isPacketModal ? '+ Custom Packet' : '+ Custom Fish'}
                </option>
              </select>
            </div>

            {selectedSaleItemId === 'custom' && (
              <div>
                <label htmlFor={`${saleFieldPrefix}-name`} className={`block text-xs font-semibold mb-1.5 ${t.muted}`}>
                  {isPacketModal ? 'Packet Name' : 'Fish Name'}
                </label>
                <input
                  id={`${saleFieldPrefix}-name`}
                  type="text"
                  required
                  placeholder={isPacketModal ? 'e.g. Dry Shark Pack (250g)' : 'e.g. Pomfret / Avoli'}
                  value={customSaleName}
                  onChange={(e) => setCustomSaleName(e.target.value)}
                  className={modalInputCls}
                />
              </div>
            )}

            {/* Quick Weight / Packet Chips */}
            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${t.muted}`}>
                {isPacketModal ? 'Quick Packets' : `Quick Weight (${saleUnit})`}
              </label>
              <div className="grid grid-cols-5 gap-1.5">
                {(isPacketModal
                  ? [
                      { val: '1', label: '1 pk' },
                      { val: '2', label: '2 pk' },
                      { val: '3', label: '3 pk' },
                      { val: '5', label: '5 pk' },
                      { val: '10', label: '10 pk' },
                    ]
                  : [
                      { val: '0.25', label: '250g' },
                      { val: '0.5', label: '500g' },
                      { val: '1', label: '1 kg' },
                      { val: '1.5', label: '1.5 kg' },
                      { val: '2', label: '2 kg' },
                    ]
                ).map((preset) => (
                  <button
                    key={preset.val}
                    type="button"
                    onClick={() => {
                      setSaleQty(preset.val);
                      setFinalTotalOverride('');
                    }}
                    className={`h-9 rounded-xl text-xs font-mono border transition-colors ${
                      saleQty === preset.val ? pillSelected : pillUnselected
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label htmlFor={`${saleFieldPrefix}-quantity`} className={`block text-xs font-semibold mb-1 ${t.muted}`}>
                  Qty ({isPacketModal ? 'pack' : saleUnit})
                </label>
                <input
                  id={`${saleFieldPrefix}-quantity`}
                  type="number"
                  step={isPacketModal ? '1' : '0.25'}
                  min={isPacketModal ? '1' : '0.25'}
                  required
                  value={saleQty}
                  onChange={(e) => {
                    setSaleQty(e.target.value);
                    setFinalTotalOverride('');
                  }}
                  className={`${modalInputCls} font-mono`}
                />
              </div>
              <div>
                <label htmlFor={`${saleFieldPrefix}-rate`} className={`block text-xs font-semibold mb-1 ${t.muted}`}>
                  Rate/{isPacketModal ? 'pack' : saleUnit}
                </label>
                <input
                  id={`${saleFieldPrefix}-rate`}
                  type="number"
                  min="1"
                  required
                  value={saleRate}
                  onChange={(e) => {
                    setSaleRate(e.target.value);
                    setFinalTotalOverride('');
                  }}
                  className={`${modalInputCls} font-mono`}
                />
              </div>
              <div>
                <label htmlFor={`${saleFieldPrefix}-total`} className={`block text-xs font-semibold mb-1 ${t.muted}`}>
                  Final ₹
                </label>
                <input
                  id={`${saleFieldPrefix}-total`}
                  type="number"
                  min="1"
                  placeholder={String(computedSaleTotal)}
                  value={finalTotalOverride}
                  onChange={(e) => setFinalTotalOverride(e.target.value)}
                  className={`w-full h-11 px-3 rounded-xl text-sm font-mono font-bold focus:outline-none ${
                    isDark
                      ? 'border border-[#E2B866]/40 bg-[#E2B866]/10 text-[#E2B866] placeholder:text-[#E2B866]/60 focus:ring-1 focus:ring-[#E2B866]'
                      : 'border border-[#00629B]/35 bg-[#00629B]/5 text-[#00629B] placeholder:text-[#00629B]/60 focus:ring-2 focus:ring-[#00629B]'
                  }`}
                />
              </div>
            </div>

            <div>
              <label htmlFor={`${saleFieldPrefix}-customer`} className={`block text-xs font-semibold mb-1.5 ${t.muted}`}>
                Customer Name / Spot (optional)
              </label>
              <input
                id={`${saleFieldPrefix}-customer`}
                type="text"
                placeholder="Roadside Customer"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className={modalInputCls}
              />
            </div>

            {!isPacketModal && (
              <div>
                <label htmlFor="sale-customer-phone" className={`block text-xs font-semibold mb-1.5 ${t.muted}`}>
                  Customer WhatsApp Number (optional)
                </label>
                <input
                  id="sale-customer-phone"
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={customerPhone}
                  onChange={(e) => {
                    setCustomerPhone(e.target.value);
                    setPhoneError('');
                  }}
                  aria-invalid={Boolean(phoneError)}
                  aria-describedby={phoneError ? 'sale-customer-phone-error' : undefined}
                  className={modalInputCls}
                />
                {phoneError && (
                  <p id="sale-customer-phone-error" role="alert" className="mt-1 text-xs text-red-500">
                    {phoneError}
                  </p>
                )}
              </div>
            )}

            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${t.muted}`}>
                Payment Received
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {(['Cash', 'UPI', 'Card', 'Credit'] as PaymentMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setSalePayment(mode)}
                    className={`h-10 rounded-xl text-xs font-semibold border transition-all ${
                      salePayment === mode
                        ? mode === 'Credit'
                          ? 'bg-[#F5B841] text-[#00446D] border-[#F5B841] font-bold'
                          : 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                        : pillUnselected
                    }`}
                  >
                    {mode === 'Credit' ? 'Later' : mode}
                  </button>
                ))}
              </div>
            </div>

            <div className={`pt-3 border-t flex items-center justify-between ${t.borderSubtle}`}>
              <div>
                <span className={`text-[11px] uppercase tracking-wider block ${t.muted}`}>
                  {salePayment === 'Credit' ? 'Customer Due' : 'Cash / UPI Income'}
                </span>
                <span className={`text-xl font-bold font-mono ${t.incomeText}`}>
                  {formatINR(effectiveSaleTotal)}
                </span>
              </div>
              <button
                type="submit"
                className={`px-6 h-11 rounded-xl text-sm transition-transform active:scale-95 ${t.primaryBtn}`}
              >
                {isPacketModal ? 'Save Packet Sale' : 'Complete Sale'}
              </button>
            </div>
          </form>
        )}

        {/* WHOLESALE PURCHASE FORM */}
        {activeModal === 'purchase' && (
          <form onSubmit={submitPurchase} className="p-5 space-y-4">
            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${t.muted}`}>
                Wholesale Shop Name
              </label>
              <input
                type="text"
                required
                value={supplier}
                onChange={(e) => setSupplier(e.target.value)}
                className={modalInputCls}
              />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {WHOLESALE_SHOP_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setSupplier(preset)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] border transition-colors ${
                      supplier === preset ? pillSelected : pillUnselected
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${t.muted}`}>
                Fish / Packet Purchased
              </label>
              <select
                value={selectedPurItemId}
                onChange={(e) => handlePurItemSelect(e.target.value)}
                className={modalInputCls}
              >
                {inventory.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.unit})
                  </option>
                ))}
                <option value="custom">+ Add New Fish / Packet</option>
              </select>
            </div>

            {selectedPurItemId === 'custom' && (
              <div className="space-y-3">
                <div>
                  <label className={`block text-xs font-semibold mb-1.5 ${t.muted}`}>
                    New Item Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tuna / Choora or Dry Shark Pack"
                    value={customPurName}
                    onChange={(e) => setCustomPurName(e.target.value)}
                    className={modalInputCls}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPurUnit('kg')}
                    className={`h-9 rounded-xl text-xs border ${
                      purUnit === 'kg' ? pillSelected : pillUnselected
                    }`}
                  >
                    Loose Fish (kg)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPurUnit('pack')}
                    className={`h-9 rounded-xl text-xs border ${
                      purUnit === 'pack' ? pillSelected : pillUnselected
                    }`}
                  >
                    Packet (pack)
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className={`block text-xs font-semibold mb-1 ${t.muted}`}>
                  Qty ({purUnit})
                </label>
                <input
                  type="number"
                  step={purUnit === 'pack' ? '1' : '0.5'}
                  min={purUnit === 'pack' ? '1' : '0.5'}
                  required
                  value={purQty}
                  onChange={(e) => setPurQty(e.target.value)}
                  className={`${modalInputCls} font-mono`}
                />
              </div>
              <div>
                <label className={`block text-xs font-semibold mb-1 ${t.muted}`}>
                  Buy ₹/{purUnit}
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={purRate}
                  onChange={(e) => setPurRate(e.target.value)}
                  className={`${modalInputCls} font-mono`}
                />
              </div>
              <div>
                <label className={`block text-xs font-semibold mb-1 ${t.muted}`}>
                  Sell ₹/{purUnit}
                </label>
                <input
                  type="number"
                  min="1"
                  value={purSellRate}
                  onChange={(e) => setPurSellRate(e.target.value)}
                  className={`${modalInputCls} font-mono`}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPurPaid(true)}
                className={`h-10 rounded-xl text-xs border transition-all ${
                  purPaid ? pillSelected : pillUnselected
                }`}
              >
                Paid Now (Outcome)
              </button>
              <button
                type="button"
                onClick={() => setPurPaid(false)}
                className={`h-10 rounded-xl text-xs border transition-all ${
                  !purPaid
                    ? 'bg-[#F5B841] text-[#00446D] border-[#F5B841] font-bold'
                    : pillUnselected
                }`}
              >
                Shop Credit Due
              </button>
            </div>

            {purPaid && (
              <div className="grid grid-cols-2 gap-2">
                {(['Cash', 'UPI'] as PaymentMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setPurPayment(mode)}
                    className={`h-9 rounded-xl text-xs font-semibold border transition-all ${
                      purPayment === mode
                        ? 'bg-rose-600 text-white border-rose-600 font-bold'
                        : pillUnselected
                    }`}
                  >
                    Paid via {mode}
                  </button>
                ))}
              </div>
            )}

            <div className={`pt-3 border-t flex items-center justify-between ${t.borderSubtle}`}>
              <div>
                <span className={`text-[11px] uppercase tracking-wider block ${t.muted}`}>
                  Wholesale Bill Total
                </span>
                <span className={`text-xl font-bold font-mono ${t.outcomeText}`}>
                  {formatINR(purTotal)}
                </span>
              </div>
              <button
                type="submit"
                className={`px-6 h-11 rounded-xl text-sm transition-transform active:scale-95 ${t.primaryBtn}`}
              >
                Load Into Car
              </button>
            </div>
          </form>
        )}

        {/* ADD OR EDIT PRODUCT ITEM FORM */}
        {activeModal === 'item' && (
          <form onSubmit={submitItem} className="p-5 space-y-4">
            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${t.muted}`}>
                Product / Fish Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Karimeen (Pearl Spot) or Squid Ring Pack"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                className={modalInputCls}
              />
            </div>

            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${t.muted}`}>
                Selling Unit Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setItemUnit('kg')}
                  className={`h-10 rounded-xl text-xs border transition-colors ${
                    itemUnit === 'kg' ? pillSelected : pillUnselected
                  }`}
                >
                  Loose Fish (/kg)
                </button>
                <button
                  type="button"
                  onClick={() => setItemUnit('pack')}
                  className={`h-10 rounded-xl text-xs border transition-colors ${
                    itemUnit === 'pack' ? pillSelected : pillUnselected
                  }`}
                >
                  Packet Item (/pack)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${t.muted}`}>
                  Selling Rate (₹/{itemUnit})
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  placeholder="280"
                  value={itemRetailRate}
                  onChange={(e) => setItemRetailRate(e.target.value)}
                  className={`${modalInputCls} font-mono`}
                />
              </div>
              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${t.muted}`}>
                  Wholesale Cost (₹/{itemUnit})
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  placeholder="190"
                  value={itemCostRate}
                  onChange={(e) => setItemCostRate(e.target.value)}
                  className={`${modalInputCls} font-mono`}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className={`block text-xs font-semibold ${t.muted}`}>
                  Available Stock ({itemUnit})
                </label>
                <div className="flex items-center gap-1">
                  {[-1, 1, 5].map((delta) => (
                    <button
                      key={delta}
                      type="button"
                      onClick={() =>
                        setItemStockQty((prev) =>
                          String(Math.max(0, Number(((parseFloat(prev) || 0) + delta).toFixed(2))))
                        )
                      }
                      className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold border transition-colors ${pillUnselected}`}
                    >
                      {delta > 0 ? `+${delta}` : delta}
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="number"
                step="0.1"
                min="0"
                required
                placeholder="12.5"
                value={itemStockQty}
                onChange={(e) => setItemStockQty(e.target.value)}
                className={`${modalInputCls} font-mono`}
              />
            </div>

            {(parseFloat(itemRetailRate) || 0) > 0 && (
              <div
                className={`p-3 rounded-xl border flex items-center justify-between text-xs ${
                  isDark
                    ? 'bg-[#0B0B0D] border-[#E2B866]/20'
                    : 'bg-[#F3F8FC] border-[#00629B]/10'
                }`}
              >
                <span className={t.muted}>Est. Margin per {itemUnit}</span>
                <span className={`font-mono font-bold ${t.incomeText}`}>
                  {formatINR(Math.round((parseFloat(itemRetailRate) || 0) - (parseFloat(itemCostRate) || 0)))}
                </span>
              </div>
            )}

            <div className={`pt-3 border-t flex flex-col gap-2.5 ${t.borderSubtle}`}>
              <button
                type="submit"
                className={`w-full h-11 rounded-xl text-sm shadow-md transition-transform active:scale-95 ${t.primaryBtn}`}
              >
                {editingItem ? 'Save Item Changes' : '+ Add Item to Stock'}
              </button>

              {editingItem && (
                <div className="flex items-center justify-between gap-2 pt-1">
                  {!confirmDeleteItem ? (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteItem(true)}
                      className={`w-full h-9 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-colors ${
                        isDark
                          ? 'border-rose-500/25 text-rose-400 hover:bg-rose-500/10'
                          : 'border-rose-200 text-rose-600 hover:bg-rose-50'
                      }`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove Item from List</span>
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteItem(false)}
                        className={`flex-1 h-9 rounded-xl text-xs font-semibold border transition-colors ${pillUnselected}`}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteInventoryItem(editingItem.id);
                          setConfirmDeleteItem(false);
                          onClose();
                        }}
                        className="flex-1 h-9 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white transition-colors"
                      >
                        Confirm Remove
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </form>
        )}

        {/* CAR & ROADSIDE CASHBOOK ENTRY FORM */}
        {activeModal === 'cash' && (
          <form onSubmit={submitCash} className="p-5 space-y-4">
            <div
              className={`grid grid-cols-2 gap-2 p-1 rounded-xl border ${
                isDark
                  ? 'bg-[#0B0B0D] border-white/[0.08]'
                  : 'bg-[#F3F8FC] border-[#00629B]/10'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  setCashType('income');
                  setCashCategory('Other Income');
                }}
                className={`h-10 rounded-lg text-xs font-bold transition-all ${
                  cashType === 'income'
                    ? isDark
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-white text-emerald-600 shadow-sm'
                    : t.muted
                }`}
              >
                + Income
              </button>
              <button
                type="button"
                onClick={() => {
                  setCashType('outcome');
                  setCashCategory('Car Fuel (Petrol/Diesel)');
                }}
                className={`h-10 rounded-lg text-xs font-bold transition-all ${
                  cashType === 'outcome'
                    ? isDark
                      ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      : 'bg-white text-rose-600 shadow-sm'
                    : t.muted
                }`}
              >
                − Outcome
              </button>
            </div>

            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${t.muted}`}>
                Category
              </label>
              <div className="flex flex-wrap gap-1.5">
                {(cashType === 'income'
                  ? (['Car Retail Sale', 'Packet Sale', 'Other Income'] as CashCategory[])
                  : ROADSIDE_EXPENSE_CATEGORIES
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCashCategory(cat);
                      if (!cashTitle) {
                        if (cat === 'Car Fuel (Petrol/Diesel)') setCashTitle('Car Fuel');
                        if (cat === 'Ice & Thermocol Box') setCashTitle('Ice Blocks for Car Box');
                        if (cat === 'Bags & Cleaning') setCashTitle('Carry Bags & Gloves');
                      }
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs border transition-colors ${
                      cashCategory === cat ? pillSelected : pillUnselected
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${t.muted}`}>
                Note / Description
              </label>
              <input
                type="text"
                required
                placeholder={
                  cashType === 'income'
                    ? 'e.g. Bulk apartment order'
                    : 'e.g. Petrol for morning roadside trip'
                }
                value={cashTitle}
                onChange={(e) => setCashTitle(e.target.value)}
                className={modalInputCls}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${t.muted}`}>
                  Amount (₹)
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  placeholder="300"
                  value={cashAmount}
                  onChange={(e) => setCashAmount(e.target.value)}
                  className={`${modalInputCls} font-mono`}
                />
              </div>
              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${t.muted}`}>
                  Payment Mode
                </label>
                <select
                  value={cashPayment}
                  onChange={(e) => setCashPayment(e.target.value as PaymentMode)}
                  className={modalInputCls}
                >
                  <option value="Cash">Cash</option>
                  <option value="UPI">UPI</option>
                  <option value="Card">Card</option>
                </select>
              </div>
            </div>

            <div className={`pt-3 border-t flex justify-end ${t.borderSubtle}`}>
              <button
                type="submit"
                className={`w-full h-11 rounded-xl text-sm font-bold shadow-md transition-transform active:scale-95 ${
                  cashType === 'income'
                    ? t.primaryBtn
                    : 'bg-rose-600 text-white hover:bg-rose-700'
                }`}
              >
                {cashType === 'income' ? 'Save Income' : 'Save Expense (Outcome)'}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
};
