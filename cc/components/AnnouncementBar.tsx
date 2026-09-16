'use client';

import { Truck, ShieldCheck, Star, Flame } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <header className="sticky top-0 z-50 bg-[#092119] text-white border-b border-emerald-900/40 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm">
        
        {/* Rating & Social Proof Pill */}
        <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 shrink-0">
          <div className="flex items-center text-amber-400 gap-0.5">
            <Star className="w-3 h-3 fill-amber-400" />
            <Star className="w-3 h-3 fill-amber-400" />
            <Star className="w-3 h-3 fill-amber-400" />
            <Star className="w-3 h-3 fill-amber-400" />
            <Star className="w-3 h-3 fill-amber-400" />
          </div>
          <span className="font-bold text-[11px] sm:text-xs text-white">4.95/5</span>
          <span className="hidden md:inline text-[11px] text-emerald-200/80">
            (+5,000 عميلة في عُمان 🇴🇲)
          </span>
        </div>

        {/* Central Core Promise */}
        <div className="flex items-center gap-2 sm:gap-4 overflow-hidden text-center justify-center font-bold">
          <span className="flex items-center gap-1.5 text-emerald-400 truncate">
            <Truck className="w-3.5 h-3.5 shrink-0" />
            <span className="text-white text-[11px] sm:text-xs">توصيل سريع لكافة الولايات</span>
          </span>
          <span className="text-white/30 hidden sm:inline">•</span>
          <span className="flex items-center gap-1.5 text-emerald-400 hidden sm:flex">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span className="text-white text-[11px] sm:text-xs">المعاينة قبل الدفع</span>
          </span>
        </div>

        {/* Urgency Badge */}
        <div className="flex items-center gap-1.5 bg-rose-500/20 text-rose-300 border border-rose-500/30 px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0">
          <Flame className="w-3 h-3 text-rose-400 fill-rose-400 animate-pulse" />
          <span>خصم 50% لليوم</span>
        </div>

      </div>
    </header>
  );
}
