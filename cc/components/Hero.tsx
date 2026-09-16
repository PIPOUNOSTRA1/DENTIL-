'use client';

import Image from 'next/image';
import { ShoppingBag, Star, Truck, ShieldCheck, ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToForm = () => {
    const form = document.getElementById('order-form');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToNext = () => {
    const next = document.getElementById('visual-experience');
    if (next) {
      next.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[88vh] flex flex-col justify-between bg-[#061A14] text-white overflow-hidden pt-8 pb-12">
      {/* Background Soft Ambient Light */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[350px] h-[350px] bg-emerald-700/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 my-auto py-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Right Column: Editorial Direct Response */}
          <div className="lg:col-span-6 text-center lg:text-right space-y-6">
            
            {/* Prestige Label & Rating */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm font-semibold text-emerald-300">
                <span className="flex text-amber-300">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                  ))}
                </span>
                <span className="w-1 h-1 rounded-full bg-white/40" />
                <span>الأكثر مبيعاً في سلطنة عُمان 🇴🇲</span>
              </div>
            </div>

            {/* Main Headline with Behance Boxed Keyword Technique */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-[1.3] tracking-tight">
              ودّعي ترهل اللغلوغ واحصلي على
              <span className="inline-block my-2 mx-1 bg-gradient-to-l from-emerald-600 to-teal-600 text-white px-3.5 sm:px-5 py-1.5 rounded-2xl shadow-xl border border-emerald-400/40 -rotate-1">
                فك مشدود ومحدد كعارضات الأزياء
              </span>
              <span className="block text-xl sm:text-2xl text-emerald-200/90 font-bold mt-1">
                بدون خيوط مؤلمة أو عمليات تجميل مكلفة ✨
              </span>
            </h1>

            {/* Short Supporting Text */}
            <p className="text-sm sm:text-base text-white/80 max-w-lg mx-auto lg:mx-0 leading-relaxed font-normal">
              قناع الشد المريح بنظام الرفع الميكانيكي 45° والبطانة المسامية. ارتديه أثناء القراءة أو النوم لمدة 30-45 دقيقة يومياً واستمتعي بنتائج طبيعية ومستمرة.
            </p>

            {/* Social Proof Strip with Customer Avatars */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-1">
              <div className="flex -space-x-2 space-x-reverse">
                <div className="w-8 h-8 rounded-full border-2 border-emerald-500 overflow-hidden relative shadow-sm">
                  <Image src="/images/review-1.jpg" alt="زبونة" fill className="object-cover" />
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-emerald-400 bg-emerald-700 text-[10px] text-white font-bold flex items-center justify-center shadow-sm">
                  م.س
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-teal-400 bg-teal-800 text-[10px] text-white font-bold flex items-center justify-center shadow-sm">
                  ف.ع
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-white block">
                  +3,850 سيدة في سلطنة عُمان
                </span>
                <span className="text-[10px] text-emerald-300">
                  استعدن ثقتهن بمحيط فك محدد وجذاب
                </span>
              </div>
            </div>

            {/* Price & Primary CTA */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start">
              <button
                onClick={scrollToForm}
                className="w-full sm:w-auto btn-primary animate-pulse-glow"
              >
                <ShoppingBag className="w-5 h-5 shrink-0" />
                <span>اطلبي الآن — الدفع نقد عند الاستلام</span>
              </button>

              <div className="text-center sm:text-right">
                <div className="flex items-baseline gap-1.5 justify-center sm:justify-start">
                  <span className="text-3xl sm:text-4xl font-black text-white">6.000</span>
                  <span className="text-sm font-bold text-emerald-400">ر.ع</span>
                  <span className="text-xs text-white/40 line-through mr-2">12.000 ر.ع</span>
                </div>
                <div className="text-[11px] sm:text-xs text-emerald-400 font-semibold mt-0.5">
                  شامل التوصيل السريع لكافة الولايات 🚚
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs text-white/70">
              <div className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>توصيل سريع لجميع المحافظات</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>معاينة الطلب مع المندوب قبل الدفع</span>
              </div>
            </div>

          </div>

          {/* Left Column: Product Visual with Behance Numbered Badges */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[420px] px-2 sm:px-0">
              
              {/* Product Card */}
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-emerald-500/20 bg-emerald-950/40">
                <Image
                  src="/images/real-product-side.jpg"
                  alt="قناع شد الوجه ونحت خط الفك الأصلي"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061A14]/85 via-transparent to-transparent pointer-events-none" />

                {/* Behance Numbered Badge [01] Top Right */}
                <div className="absolute top-4 right-4 bg-white/95 text-[#092119] border border-emerald-200 px-3.5 py-2 rounded-2xl shadow-xl flex items-center gap-2.5">
                  <span className="text-[11px] font-black text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded-md">
                    [01]
                  </span>
                  <div className="text-right">
                    <div className="text-xs font-black text-[#092119]">فتحات تشريحية للأذن</div>
                    <div className="text-[10px] text-gray-500">راحة فائقة أثناء النوم والجلوس</div>
                  </div>
                </div>

                {/* Behance Numbered Badge [02] Bottom Left */}
                <div className="absolute bottom-4 left-4 bg-[#092119]/95 backdrop-blur-md text-white border border-emerald-500/40 px-3.5 py-2 rounded-2xl shadow-xl flex items-center gap-2.5">
                  <span className="text-[11px] font-black text-emerald-300 bg-emerald-900/60 px-1.5 py-0.5 rounded-md border border-emerald-500/30">
                    [02]
                  </span>
                  <div className="text-right">
                    <div className="text-xs font-bold text-white">شد ميكانيكي بزاوية 45°</div>
                    <div className="text-[10px] text-emerald-300">رفع فوري للذقن والترهلات</div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Subtle Scroll Down */}
      <div className="text-center pb-2 z-10">
        <button 
          onClick={scrollToNext}
          aria-label="انتقلي للتفاصيل"
          className="inline-flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors text-xs font-medium cursor-pointer"
        >
          <span>اكتشفي كيف يعمل القناع</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
