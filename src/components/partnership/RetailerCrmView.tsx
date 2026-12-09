'use client';

import React, { useState, useMemo } from 'react';
import {
  Store,
  Plus,
  MapPin,
  Phone,
  ShoppingBag,
  CheckCircle2,
  ShieldAlert,
  Lock,
  IndianRupee,
  Trash2,
} from 'lucide-react';
import {
  LeadStage,
  PartnershipState,
  PaymentMode,
  RetailerCategory,
  RetailerLead,
  RetailerVisitLog,
  UserRole,
} from '../../types/partnership';
import {
  LEAD_STAGES_ORDER,
  PAYING_STAGES,
  PartnershipMetrics,
  formatINR,
  getTodayIso,
} from '../../lib/partnershipEngine';
import { getErpTheme } from '../erp/erpTheme';
import { SimpleModal } from './SimpleModal';

interface Props {
  state: PartnershipState;
  metrics: PartnershipMetrics;
  role: UserRole;
  isDark: boolean;
  onAddLead: (
    payload: Omit<
      RetailerLead,
      | 'id'
      | 'totalOrderValue'
      | 'paidAmount'
      | 'paymentStatus'
      | 'repeatOrdersCount'
      | 'visits'
      | 'orders'
      | 'createdAt'
      | 'updatedAt'
    >
  ) => void;
  onUpdateStage: (
    retailerId: string,
    patch: {
      stage?: LeadStage;
      followUpDate?: string;
      sampleProvided?: boolean;
      sampleDetails?: string;
      customerFeedback?: string;
    }
  ) => void;
  onLogVisit: (retailerId: string, visit: Omit<RetailerVisitLog, 'id'>) => void;
  onAddOrder: (
    retailerId: string,
    orderInput: {
      date: string;
      productSummary: string;
      amount: number;
      paidAmount: number;
      paymentMode?: PaymentMode;
      stockBatchNote?: string;
    }
  ) => void;
  onRecordPayment: (
    retailerId: string,
    orderId: string,
    additionalPaid: number,
    mode: PaymentMode
  ) => void;
  onApproveOrder: (retailerId: string, orderId: string) => void;
  onDeleteRetailer?: (retailerId: string) => void;
  onDeleteOrder?: (retailerId: string, orderId: string) => void;
}

export const RetailerCrmView: React.FC<Props> = ({
  state,
  metrics,
  role,
  isDark,
  onAddLead,
  onUpdateStage,
  onLogVisit,
  onAddOrder,
  onRecordPayment,
  onApproveOrder,
  onDeleteRetailer,
  onDeleteOrder,
}) => {
  const t = getErpTheme(isDark);
  const todayIso = getTodayIso();

  const [addShopOpen, setAddShopOpen] = useState(false);
  const [orderModalShop, setOrderModalShop] = useState<RetailerLead | null>(null);
  const [visitModalShop, setVisitModalShop] = useState<RetailerLead | null>(null);
  const [detailShopId, setDetailShopId] = useState<string | null>(null);
  const [confirmDeleteShopId, setConfirmDeleteShopId] = useState<string | null>(null);

  const [filterMode, setFilterMode] = useState<'all' | 'leads' | 'paying' | 'unpaid'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Add Shop Form
  const [retailerName, setRetailerName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Manjeri, Malappuram');
  const [category, setCategory] = useState<RetailerCategory>('Supermarket');
  const [productInterest, setProductInterest] = useState('Dry Netholi, Dry Prawns, Curry Cut');
  const [sampleProvided, setSampleProvided] = useState(false);
  const [followUpDate, setFollowUpDate] = useState(todayIso);

  // Order Form
  const [orderSummary, setOrderSummary] = useState('');
  const [orderAmount, setOrderAmount] = useState('');
  const [orderPaid, setOrderPaid] = useState('');
  const [orderMode, setOrderMode] = useState<PaymentMode>('UPI');
  const [stockBatchNote, setStockBatchNote] = useState('');

  // Visit Form
  const [visitNotes, setVisitNotes] = useState('');
  const [visitOutcome, setVisitOutcome] = useState('');
  const [visitConsent, setVisitConsent] = useState(false);

  const filteredRetailers = useMemo(() => {
    return state.retailers.filter((r) => {
      if (filterMode === 'leads' && PAYING_STAGES.includes(r.stage)) return false;
      if (filterMode === 'paying' && !PAYING_STAGES.includes(r.stage)) return false;
      if (filterMode === 'unpaid' && r.totalOrderValue - r.paidAmount <= 0) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          r.retailerName.toLowerCase().includes(q) ||
          r.location.toLowerCase().includes(q) ||
          r.contactPerson.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [state.retailers, filterMode, searchQuery]);

  const detailShop = state.retailers.find((r) => r.id === detailShopId) || null;

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!retailerName.trim()) return;
    onAddLead({
      retailerName: retailerName.trim(),
      contactPerson: contactPerson.trim() || 'Shop Owner',
      phone: phone.trim(),
      location: location.trim(),
      category,
      stage: sampleProvided ? 'Sample Given' : 'New',
      firstContactDate: todayIso,
      followUpDate,
      productInterest: productInterest.trim(),
      sampleProvided,
      customerFeedback: '',
    });
    setRetailerName('');
    setContactPerson('');
    setPhone('');
    setSampleProvided(false);
    setAddShopOpen(false);
  };

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderModalShop) return;
    const amt = Number(orderAmount) || 0;
    if (amt <= 0) return;
    onAddOrder(orderModalShop.id, {
      date: todayIso,
      productSummary: orderSummary.trim() || 'CEEYEM Marine Foods Packs',
      amount: amt,
      paidAmount: Number(orderPaid) || 0,
      paymentMode: orderMode,
      stockBatchNote: stockBatchNote.trim() || undefined,
    });
    setOrderSummary('');
    setOrderAmount('');
    setOrderPaid('');
    setStockBatchNote('');
    setOrderModalShop(null);
  };

  const handleCreateVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitModalShop || !visitNotes.trim()) return;
    onLogVisit(visitModalShop.id, {
      date: todayIso,
      notes: visitNotes.trim(),
      outcome: visitOutcome.trim() || 'Follow-up scheduled',
      locationLabel: visitConsent ? visitModalShop.location : undefined,
      consented: visitConsent,
    });
    setVisitNotes('');
    setVisitOutcome('');
    setVisitConsent(false);
    setVisitModalShop(null);
  };

  return (
    <div className="space-y-6">
      {/* Header & Simple Funnel Numbers */}
      <div className={`p-5 sm:p-6 space-y-4 ${t.card}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className={`font-heading text-lg font-bold flex items-center gap-2 ${t.heading}`}>
              <Store className={`w-5 h-5 ${t.accentText}`} />
              Shops, Leads & Paid Sales
            </h2>
            <p className={`text-sm mt-1 ${t.muted}`}>
              Track every shop from first visit to repeat paid orders. Only paid money counts as real sales.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAddShopOpen(true)}
            className={`px-5 py-3 rounded-xl text-sm flex items-center justify-center gap-2 shrink-0 ${t.primaryBtn}`}
          >
            <Plus className="w-4 h-4" /> Add New Shop
          </button>
        </div>

        {/* 4 Clean Summary Boxes */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className={`p-3.5 rounded-xl ${isDark ? 'bg-white/[0.04]' : 'bg-[#F3F8FC]'}`}>
            <div className={`text-xs ${t.muted}`}>Total Shops & Leads</div>
            <div className={`text-xl font-bold mt-0.5 ${t.heading}`}>
              {metrics.leadsGenerated}{' '}
              <span className={`text-xs font-normal ${t.muted}`}>({metrics.samplesDistributed} sampled)</span>
            </div>
          </div>
          <div className={`p-3.5 rounded-xl ${isDark ? 'bg-white/[0.04]' : 'bg-[#F3F8FC]'}`}>
            <div className={`text-xs ${t.muted}`}>Paying & Repeat Shops</div>
            <div className={`text-xl font-bold mt-0.5 ${t.heading}`}>
              {metrics.firstTimePayingRetailers} paying{' '}
              <span className={`text-xs font-normal ${t.muted}`}>• {metrics.repeatCustomers} repeat</span>
            </div>
          </div>
          <div className={`p-3.5 rounded-xl ${isDark ? 'bg-emerald-500/10' : 'bg-emerald-50'}`}>
            <div className={`text-xs ${t.muted}`}>Paid Sales Collected</div>
            <div className={`text-xl font-bold mt-0.5 ${t.incomeText}`}>
              {formatINR(metrics.paymentsCollected)}
            </div>
          </div>
          <div className={`p-3.5 rounded-xl ${isDark ? 'bg-rose-500/10' : 'bg-rose-50'}`}>
            <div className={`text-xs flex items-center gap-1 ${t.muted}`}>
              <ShieldAlert className="w-3.5 h-3.5 text-rose-500" /> Unpaid Credit (Excluded)
            </div>
            <div className={`text-xl font-bold mt-0.5 ${t.outcomeText}`}>
              {formatINR(metrics.unpaidReceivables)}
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: `All Shops (${state.retailers.length})` },
              { id: 'leads', label: 'Leads & Samples' },
              { id: 'paying', label: 'Paying Customers' },
              { id: 'unpaid', label: 'Owes Payment' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilterMode(f.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                filterMode === f.id ? t.pillActive : t.pillInactive
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search shop name or town..."
          className={`px-3.5 py-2 rounded-xl text-sm sm:w-64 ${t.input}`}
        />
      </div>

      {/* Clean Shop Cards Grid */}
      {filteredRetailers.length === 0 ? (
        <div className={`p-10 text-center ${t.card}`}>
          <p className={`text-sm ${t.muted}`}>
            No shops added yet. Click <strong>Add New Shop</strong> above to start tracking your first retailer.
          </p>
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredRetailers.map((shop) => {
          const unpaid = Math.max(0, shop.totalOrderValue - shop.paidAmount);
          return (
            <div key={shop.id} className={`p-5 space-y-4 ${t.card}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className={`font-heading text-base font-bold ${t.heading}`}>
                    {shop.retailerName}
                  </h3>
                  <div className={`text-xs mt-1 flex flex-wrap items-center gap-3 ${t.muted}`}>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {shop.location}
                    </span>
                    <span>• {shop.category}</span>
                    {shop.phone && (
                      <span className="inline-flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5" /> {shop.phone}
                      </span>
                    )}
                  </div>
                </div>

                <select
                  value={shop.stage}
                  onChange={(e) =>
                    onUpdateStage(shop.id, { stage: e.target.value as LeadStage })
                  }
                  aria-label="Shop stage"
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-bold ${t.input}`}
                >
                  {LEAD_STAGES_ORDER.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className={`p-2.5 rounded-xl ${isDark ? 'bg-white/[0.04]' : 'bg-slate-50'}`}>
                  <div className={t.muted}>Paid</div>
                  <div className={`font-bold text-sm mt-0.5 ${t.incomeText}`}>
                    {formatINR(shop.paidAmount)}
                  </div>
                </div>
                <div className={`p-2.5 rounded-xl ${isDark ? 'bg-white/[0.04]' : 'bg-slate-50'}`}>
                  <div className={t.muted}>Unpaid Due</div>
                  <div className={`font-bold text-sm mt-0.5 ${unpaid > 0 ? t.outcomeText : t.heading}`}>
                    {formatINR(unpaid)}
                  </div>
                </div>
                <div className={`p-2.5 rounded-xl ${isDark ? 'bg-white/[0.04]' : 'bg-slate-50'}`}>
                  <div className={t.muted}>Activity</div>
                  <div className={`font-bold text-sm mt-0.5 ${t.heading}`}>
                    {shop.visits.length} visits • {shop.orders.length} ord
                  </div>
                </div>
              </div>

              {shop.customerFeedback && (
                <p className={`text-xs italic ${t.muted}`}>“{shop.customerFeedback}”</p>
              )}

              <div className={`pt-3 border-t flex flex-wrap items-center justify-between gap-2 ${t.borderSubtle}`}>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setVisitModalShop(shop)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${t.pillInactive}`}
                  >
                    + Log Visit
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderModalShop(shop)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${t.pillInactive}`}
                  >
                    + Add Order
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {role === 'founder' && onDeleteRetailer && (
                    confirmDeleteShopId === shop.id ? (
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteRetailer(shop.id);
                          setConfirmDeleteShopId(null);
                        }}
                        className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-600 text-white"
                      >
                        Confirm Delete
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteShopId(shop.id)}
                        title="Delete shop"
                        className={`p-1.5 rounded-xl ${
                          isDark ? 'hover:bg-rose-500/20 text-rose-400' : 'hover:bg-rose-50 text-rose-600'
                        }`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )
                  )}
                  <button
                    type="button"
                    onClick={() => setDetailShopId(shop.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold ${t.pillActive}`}
                  >
                    Orders & History →
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      )}

      {/* Add Shop Modal */}
      <SimpleModal
        open={addShopOpen}
        onClose={() => setAddShopOpen(false)}
        title="Add New Shop or Lead"
        subtitle="Record a Malappuram retailer, hotel, or wholesale contact"
        isDark={isDark}
      >
        <form onSubmit={handleCreateLead} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Shop Name *</label>
              <input
                type="text"
                required
                value={retailerName}
                onChange={(e) => setRetailerName(e.target.value)}
                placeholder="e.g., Bismi Supermart"
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Town / Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Owner / Contact Name</label>
              <input
                type="text"
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                placeholder="Person name"
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98..."
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Shop Type</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as RetailerCategory)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              >
                <option value="Supermarket">Supermarket</option>
                <option value="Provision Store">Provision Store</option>
                <option value="Dry Fish Specialist">Dry Fish Specialist</option>
                <option value="Hotel / Catering">Hotel / Catering</option>
                <option value="Wholesale Sub-dealer">Wholesale Sub-dealer</option>
              </select>
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Next Follow-up Date</label>
              <input
                type="date"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
          </div>

          <div>
            <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Products Interested In</label>
            <input
              type="text"
              value={productInterest}
              onChange={(e) => setProductInterest(e.target.value)}
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
            />
          </div>

          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={sampleProvided}
              onChange={(e) => setSampleProvided(e.target.checked)}
            />
            <span className={t.heading}>Sample pack already given to this shop</span>
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAddShopOpen(false)}
              className={`px-4 py-2.5 rounded-xl text-sm ${t.pillInactive}`}
            >
              Cancel
            </button>
            <button type="submit" className={`px-6 py-2.5 rounded-xl text-sm ${t.primaryBtn}`}>
              Save Shop
            </button>
          </div>
        </form>
      </SimpleModal>

      {/* Log Visit Modal */}
      <SimpleModal
        open={Boolean(visitModalShop)}
        onClose={() => setVisitModalShop(null)}
        title={visitModalShop ? `Log Visit — ${visitModalShop.retailerName}` : 'Log Visit'}
        isDark={isDark}
      >
        <form onSubmit={handleCreateVisit} className="space-y-4">
          <div>
            <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>What happened during the visit? *</label>
            <textarea
              rows={2}
              required
              value={visitNotes}
              onChange={(e) => setVisitNotes(e.target.value)}
              placeholder="e.g., Met store owner, showed dry netholi pouches..."
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
            />
          </div>
          <div>
            <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Result / Next Step</label>
            <input
              type="text"
              value={visitOutcome}
              onChange={(e) => setVisitOutcome(e.target.value)}
              placeholder="e.g., Agreed to order on Friday"
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
            />
          </div>
          <label className="flex items-center gap-2 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={visitConsent}
              onChange={(e) => setVisitConsent(e.target.checked)}
            />
            <span className={t.muted}>Save town location tag for this visit ({visitModalShop?.location})</span>
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setVisitModalShop(null)}
              className={`px-4 py-2.5 rounded-xl text-sm ${t.pillInactive}`}
            >
              Cancel
            </button>
            <button type="submit" className={`px-6 py-2.5 rounded-xl text-sm ${t.primaryBtn}`}>
              Save Visit
            </button>
          </div>
        </form>
      </SimpleModal>

      {/* Record Order Modal */}
      <SimpleModal
        open={Boolean(orderModalShop)}
        onClose={() => setOrderModalShop(null)}
        title={orderModalShop ? `New Order — ${orderModalShop.retailerName}` : 'New Order'}
        subtitle="If the shop has not paid yet, enter 0 in Money Paid Now"
        isDark={isDark}
      >
        <form onSubmit={handleCreateOrder} className="space-y-4">
          <div>
            <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Items & Quantity *</label>
            <input
              type="text"
              required
              value={orderSummary}
              onChange={(e) => setOrderSummary(e.target.value)}
              placeholder="e.g., 30x Dry Netholi 200g + 10x Dry Prawns"
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Total Bill Amount (₹) *</label>
              <input
                type="number"
                min="1"
                required
                value={orderAmount}
                onChange={(e) => setOrderAmount(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Money Paid Now (₹)</label>
              <input
                type="number"
                min="0"
                value={orderPaid}
                onChange={(e) => setOrderPaid(e.target.value)}
                placeholder="0 if credit"
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Payment Method</label>
              <select
                value={orderMode}
                onChange={(e) => setOrderMode(e.target.value as PaymentMode)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              >
                <option value="UPI">UPI</option>
                <option value="Cash">Cash</option>
                <option value="Bank Transfer">Bank Transfer</option>
              </select>
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Stock Batch #</label>
              <input
                type="text"
                value={stockBatchNote}
                onChange={(e) => setStockBatchNote(e.target.value)}
                placeholder="Optional (e.g. CM-05)"
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setOrderModalShop(null)}
              className={`px-4 py-2.5 rounded-xl text-sm ${t.pillInactive}`}
            >
              Cancel
            </button>
            <button type="submit" className={`px-6 py-2.5 rounded-xl text-sm ${t.primaryBtn}`}>
              Save Order
            </button>
          </div>
        </form>
      </SimpleModal>

      {/* Shop Detail History Modal */}
      <SimpleModal
        open={Boolean(detailShop)}
        onClose={() => setDetailShopId(null)}
        title={detailShop ? detailShop.retailerName : 'Shop Details'}
        subtitle={detailShop ? `${detailShop.location} • ${detailShop.contactPerson}` : undefined}
        isDark={isDark}
      >
        {detailShop && (
          <div className="space-y-5">
            <div>
              <h4 className={`text-xs font-bold uppercase mb-2 flex items-center gap-1.5 ${t.muted}`}>
                <ShoppingBag className="w-3.5 h-3.5" /> Orders & Payments ({detailShop.orders.length})
              </h4>
              {detailShop.orders.length === 0 ? (
                <p className={`text-xs ${t.muted}`}>No orders yet.</p>
              ) : (
                <div className="space-y-2.5">
                  {detailShop.orders.map((ord) => {
                    const due = Math.max(0, ord.amount - ord.paidAmount);
                    const isLocked = ord.approvedByFounder && ord.paymentStatus === 'Paid' && role !== 'founder';
                    return (
                      <div
                        key={ord.id}
                        className={`p-3.5 rounded-xl border text-xs space-y-2 ${
                          isDark ? 'bg-[#0B0B0D] border-white/10' : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className={`font-bold text-sm ${t.heading}`}>{ord.productSummary}</div>
                            <div className={t.muted}>{ord.date} • {ord.isFirstOrder ? 'First Order' : 'Repeat Order'}</div>
                          </div>
                          <span
                            className={`px-2.5 py-0.5 rounded-full font-bold ${
                              ord.paymentStatus === 'Paid'
                                ? 'bg-emerald-500/15 text-emerald-500'
                                : ord.paymentStatus === 'Partial'
                                ? 'bg-amber-500/15 text-amber-500'
                                : 'bg-rose-500/15 text-rose-500'
                            }`}
                          >
                            {ord.paymentStatus}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span>
                            Bill: <strong>{formatINR(ord.amount)}</strong> • Paid:{' '}
                            <strong className={t.incomeText}>{formatINR(ord.paidAmount)}</strong>
                            {due > 0 && <span className={`ml-2 font-bold ${t.outcomeText}`}>(Due: {formatINR(due)})</span>}
                          </span>

                          <div className="flex items-center gap-2">
                            {due > 0 && !isLocked && (
                              <button
                                type="button"
                                onClick={() => onRecordPayment(detailShop.id, ord.id, due, 'UPI')}
                                className="px-3 py-1 rounded-lg font-bold bg-emerald-600 text-white flex items-center gap-1"
                              >
                                <IndianRupee className="w-3 h-3" /> Mark Paid ({formatINR(due)})
                              </button>
                            )}
                            {role === 'founder' && !ord.approvedByFounder && (
                              <button
                                type="button"
                                onClick={() => onApproveOrder(detailShop.id, ord.id)}
                                className={`px-3 py-1 rounded-lg font-bold flex items-center gap-1 ${t.pillActive}`}
                              >
                                <CheckCircle2 className="w-3 h-3" /> Verify
                              </button>
                            )}
                            {ord.approvedByFounder && (
                              <span className={`flex items-center gap-1 ${t.incomeText}`}>
                                <Lock className="w-3 h-3" /> Verified
                              </span>
                            )}
                            {role === 'founder' && onDeleteOrder && (
                              <button
                                type="button"
                                onClick={() => onDeleteOrder(detailShop.id, ord.id)}
                                title="Delete order"
                                className={`p-1 rounded-lg ${
                                  isDark ? 'hover:bg-rose-500/20 text-rose-400' : 'hover:bg-rose-50 text-rose-600'
                                }`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div>
              <h4 className={`text-xs font-bold uppercase mb-2 ${t.muted}`}>
                Visit History ({detailShop.visits.length})
              </h4>
              {detailShop.visits.length === 0 ? (
                <p className={`text-xs ${t.muted}`}>No visits logged yet.</p>
              ) : (
                <div className="space-y-2">
                  {detailShop.visits.map((v) => (
                    <div
                      key={v.id}
                      className={`p-3 rounded-xl text-xs ${
                        isDark ? 'bg-white/[0.04]' : 'bg-[#F3F8FC]'
                      }`}
                    >
                      <strong className={t.heading}>{v.date}:</strong> {v.notes} —{' '}
                      <span className={t.accentText}>{v.outcome}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </SimpleModal>
    </div>
  );
};
