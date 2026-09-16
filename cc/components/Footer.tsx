'use client';

import { ShieldCheck, Truck, RotateCcw, Clock, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#092119] text-white pt-14 pb-28 md:pb-14 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Badges Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-white/10 text-center">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-emerald-400 mb-1">
              <Truck className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-sm text-white">توصيل سريع</h4>
            <p className="text-xs text-white/70">لكل محافظات وولايات سلطنة عُمان</p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-emerald-400 mb-1">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-sm text-white">الدفع عند الاستلام</h4>
            <p className="text-xs text-white/70">لا تدفعي أي مبالغ إلا عند وصول الطلب</p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-emerald-400 mb-1">
              <RotateCcw className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-sm text-white">ضمان المعاينة</h4>
            <p className="text-xs text-white/70">حق استبدال المنتج في حال وجود أي عيب مصنعي</p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-emerald-400 mb-1">
              <Clock className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-sm text-white">خدمة عملاء مستمرة</h4>
            <p className="text-xs text-white/70">متابعة طلبك خطوة بخطوة حتى الاستلام</p>
          </div>
        </div>

        {/* Main Footer Info */}
        <div className="py-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-right">
          <div>
            <h3 className="text-xl font-black text-emerald-400 mb-3">
              قناع شد الوجه المضاد للتجاعيد V-Line
            </h3>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-sm mx-auto md:mx-0">
              الحل غير الجراحي الأمثل لنحت وتحديد ملامح الوجه وخط الفك بطريقة طبيعية وآمنة وأنتِ في راحة منزلك.
            </p>
          </div>

          <div className="text-center">
            <h4 className="font-bold text-sm text-white/90 mb-3">سياسات المتجر والضمان</h4>
            <div className="flex flex-wrap justify-center gap-3 text-xs text-white/70">
              <span className="hover:text-emerald-400 transition-colors">سياسة الخصوصية</span>
              <span>•</span>
              <span className="hover:text-emerald-400 transition-colors">الشحن والتوصيل</span>
              <span>•</span>
              <span className="hover:text-emerald-400 transition-colors">سياسة الاستبدال</span>
              <span>•</span>
              <span className="hover:text-emerald-400 transition-colors">الشروط والأحكام</span>
            </div>
          </div>

          <div className="text-center md:text-left text-xs text-white/60 space-y-2">
            <p>تنبيه: النتائج قد تتفاوت من سيدة لأخرى تبعاً لطبيعة البشرة والالتزام بالاستخدام اليومي.</p>
            <p>سلطنة عُمان 🇴🇲 — جميع الحقوق محفوظة {new Date().getFullYear()}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
