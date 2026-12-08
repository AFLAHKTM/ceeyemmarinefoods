'use client';

import React, { useState } from 'react';
import { MapPin, Search, Phone, Mail, Clock, ThermometerSnowflake, CheckCircle2, ArrowRight, Navigation, Sparkles } from 'lucide-react';
import { HUBS } from '../../data/stores';
import { useUI } from '../../context/UIContext';
import { MaskedText } from '../motion/MaskedText';
import { RollingText } from '../motion/RollingText';

export const StoreLocator: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHub, setSelectedHub] = useState(HUBS[0]);
  const [pincodeCheckResult, setPincodeCheckResult] = useState<string | null>(null);
  const { scrollToSection } = useUI();

  const handlePincodeSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    // Check if query matches a pincode in any hub
    const matched = HUBS.find(
      (hub) =>
        hub.pincodes.includes(query) ||
        hub.city.toLowerCase().includes(query.toLowerCase()) ||
        hub.state.toLowerCase().includes(query.toLowerCase())
    );

    if (matched) {
      setSelectedHub(matched);
      setPincodeCheckResult(`Great news! Pincode/City "${query}" is actively covered with Same-Day Cold Express.`);
    } else {
      setPincodeCheckResult(`Pincode "${query}" is scheduled for coverage expansion. We currently serve major pincodes in Mumbai, Bengaluru, Kochi, Delhi, and Chennai.`);
    }
  };

  return (
    <section id="store-locator" className="py-24 bg-bucks-dark relative overflow-hidden border-t border-bucks-cream/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bucks-card border border-bucks-cream/15 text-bucks-orange font-mono text-xs font-bold uppercase tracking-widest mb-4">
            <MapPin className="w-3.5 h-3.5 text-bucks-orange" />
            [ COLD LOGISTICS NETWORK ]
          </div>
          <MaskedText
            tag="h2"
            text="FIND CEEYME NEAR YOU."
            charByChar
            delay={0.1}
            highlightWords={['NEAR', 'YOU.']}
            highlightClass="not-italic font-bold text-bucks-orange"
            className="font-serif italic font-normal text-3xl sm:text-5xl lg:text-6xl text-bucks-cream tracking-tight uppercase"
          />
          <p className="text-bucks-cream/70 text-xs sm:text-sm mt-4 font-mono leading-relaxed">
            Locate your regional cold hub or verify instantaneous same-day doorstep delivery coverage for your PIN code.
          </p>
        </div>

        {/* Pincode Search Bar */}
        <div className="max-w-xl mx-auto mb-12">
          <form onSubmit={handlePincodeSearch} className="relative flex items-center shadow-2xl">
            <Search className="w-5 h-5 text-bucks-orange absolute left-5 pointer-events-none" />
            <input
              type="text"
              placeholder="Enter PIN code or City (e.g. 400001, 560001, Kochi)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-14 pr-32 py-4 rounded-full bg-bucks-card border border-bucks-cream/20 text-bucks-cream text-sm placeholder-bucks-cream/40 focus:outline-none focus:border-bucks-orange font-mono"
            />
            <button
              type="submit"
              className="group absolute right-2 px-6 py-2.5 rounded-full bg-bucks-orange hover:bg-bucks-cream hover:text-bucks-dark text-bucks-dark font-mono font-bold text-xs uppercase tracking-widest transition-all"
            >
              <RollingText text="CHECK" />
            </button>
          </form>

          {/* Search Result Feedback */}
          {pincodeCheckResult && (
            <div className={`mt-3 p-3.5 rounded-2xl text-xs flex items-center gap-2 border font-mono ${
              pincodeCheckResult.includes('Great news')
                ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/30'
                : 'bg-amber-950/60 text-amber-300 border-amber-500/30'
            }`}>
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{pincodeCheckResult}</span>
            </div>
          )}

          {/* Quick sample chips */}
          <div className="flex items-center justify-center gap-2 mt-3 text-[11px] text-bucks-cream/50 font-mono">
            <span>Quick test:</span>
            {['400001 (Mumbai)', '560001 (Blr)', '682001 (Kochi)', '110001 (Delhi)'].map((chip) => (
              <button
                key={chip}
                onClick={() => {
                  setSearchQuery(chip.split(' ')[0]);
                  const matched = HUBS.find((h) => h.pincodes.includes(chip.split(' ')[0]));
                  if (matched) setSelectedHub(matched);
                  setPincodeCheckResult(`Coverage Verified for ${chip}! Same-day cold slots available.`);
                }}
                className="underline hover:text-bucks-orange transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Hubs Selector & Active Details Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start font-mono">
          {/* Hubs List (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-bucks-cream/70 mb-2">
              Regional Cold Logistics Hubs ({HUBS.length}):
            </p>
            {HUBS.map((hub) => (
              <div
                key={hub.id}
                onClick={() => setSelectedHub(hub)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  selectedHub.id === hub.id
                    ? 'bg-bucks-card border-bucks-orange shadow-xl'
                    : 'bg-bucks-card/60 border-bucks-cream/15 hover:border-bucks-cream/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-serif font-bold text-sm text-bucks-cream uppercase">
                    {hub.city} Hub
                  </h4>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/60 text-emerald-300 border border-emerald-500/30 font-bold">
                    Active Reefer
                  </span>
                </div>
                <p className="text-xs text-bucks-cream/60 mt-1 line-clamp-1 font-sans">
                  {hub.name}
                </p>
                <p className="text-[11px] text-bucks-orange mt-2 font-mono">
                  {hub.coldStorageTemp} • {hub.sameDayCutoff}
                </p>
              </div>
            ))}
          </div>

          {/* Active Hub Card (7 cols) */}
          <div className="lg:col-span-7 bg-bucks-card rounded-3xl border border-bucks-cream/15 p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-bucks-cream/15 gap-3">
              <div>
                <span className="text-[10px] font-mono text-bucks-orange uppercase tracking-widest font-bold">
                  PRIMARY COLD LOGISTICS FACILITY
                </span>
                <h3 className="font-serif font-black text-2xl text-bucks-cream uppercase tracking-tight mt-1">
                  {selectedHub.name}
                </h3>
              </div>

              <button
                onClick={() => scrollToSection('shop-section')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-bucks-cream hover:bg-bucks-orange text-bucks-dark hover:text-bucks-dark font-mono font-bold text-xs uppercase tracking-widest self-start sm:self-auto transition-colors"
              >
                <span>ORDER ONLINE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Address & Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="space-y-1">
                <span className="text-bucks-cream/50 font-bold flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                  <MapPin className="w-3.5 h-3.5 text-bucks-orange" />
                  Hub Address
                </span>
                <p className="text-bucks-cream/80 leading-relaxed font-sans">{selectedHub.address}</p>
              </div>

              <div className="space-y-1">
                <span className="text-bucks-cream/50 font-bold flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                  <Clock className="w-3.5 h-3.5 text-bucks-orange" />
                  Operational Hours
                </span>
                <p className="text-bucks-cream/80">{selectedHub.hours}</p>
              </div>

              <div className="space-y-1">
                <span className="text-bucks-cream/50 font-bold flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                  <Phone className="w-3.5 h-3.5 text-bucks-orange" />
                  Harbour Hotline
                </span>
                <p className="text-bucks-cream/80 font-mono">{selectedHub.phone}</p>
              </div>

              <div className="space-y-1">
                <span className="text-bucks-cream/50 font-bold flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                  <ThermometerSnowflake className="w-3.5 h-3.5 text-bucks-orange" />
                  Chamber Temp
                </span>
                <p className="text-emerald-300 font-mono font-bold">{selectedHub.coldStorageTemp}</p>
              </div>
            </div>

            {/* Delivery Slots */}
            <div className="pt-4 border-t border-bucks-cream/15 font-mono">
              <span className="text-[11px] font-bold text-bucks-cream/70 uppercase tracking-wider block mb-2">
                Available Daily Cold Slots:
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedHub.deliverySlots.map((slot, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-full bg-bucks-dark border border-bucks-cream/20 text-bucks-cream text-xs font-mono"
                  >
                    {slot}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
