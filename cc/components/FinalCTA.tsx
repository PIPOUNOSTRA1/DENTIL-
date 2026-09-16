'use client';

import { ShoppingBag, Star, Truck, ShieldCheck, Heart } from 'lucide-react';

export default function FinalCTA() {
  const scrollToForm = () => {
    const form = document.getElementById('order-form');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-gradient-to-b from-[#12372A] via-[#092119] to-[#092119] text-white py-16 sm:py-24 px-4 sm:px-6 overflow-hidden border-t border-white/10">
      {/* Background Soft Glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto text-center relative z-10 space-y-6">
        
        {/* Desire Hook */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold text-white/90 border border-white/15">
          <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
          <span>امنحي نفسك العناية والراحة التي تستحقينها</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight">
          جاهزة لتستيقظي كل صباح
          <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-l from-emerald-300 via-teal-200 to-white">
            بوجه مشدود وثقة متجددة؟
          </span>
        </h2>

        <p className="text-sm sm:text-base text-white/80 max-w-xl mx-auto leading-relaxed">
          انضمي لآلاف السيدات في سلطنة عُمان اللواتي جعلن قناع الشد جزءاً أساسياً من روتينهن المسائي المفضل.
        </p>

        {/* Offer Summary & Big Action Button */}
        <div className="pt-2 max-w-md mx-auto space-y-4">
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-center">
            <span className="text-xs text-white/70 block mb-1">عرض اليوم في سلطنة عُمان</span>
            <div className="flex items-baseline justify-center gap-2">
              <span className="text-3xl sm:text-4xl font-black text-emerald-300">6.000 ر.ع</span>
              <span className="text-xs text-white/50 line-through">12.000 ر.ع</span>
              <span className="text-xs text-emerald-400 font-bold mr-2">(خصم 50%)</span>
            </div>
          </div>

          <button
            onClick={scrollToForm}
            className="w-full btn-primary text-base sm:text-lg min-h-[56px] py-4 px-8 rounded-2xl font-black flex items-center justify-center gap-3 shadow-2xl"
          >
            <ShoppingBag className="w-5 h-5 shrink-0" />
            <span>اطلبي الآن — ادفعي عند الاستلام 🇴🇲</span>
          </button>
        </div>

        {/* Trust assurances */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs sm:text-sm text-white/75">
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4 text-emerald-400" />
            <span>توصيل سريع لجميع المحافظات</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>دفع نقد عند الاستلام بعد المعاينة</span>
          </div>
        </div>

      </div>
    </section>
  );
}
