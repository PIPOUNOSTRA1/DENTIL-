'use client';

import Link from 'next/link';
import { CheckCircle2, ShoppingBag, Truck, PhoneCall, ArrowRight, MessageCircle } from 'lucide-react';

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col justify-between" dir="rtl">
      {/* Top mini header */}
      <header className="py-6 border-b border-border bg-surface">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Link href="/" className="text-xl font-bold text-primary">
            قناع شد الوجه المضاد للتجاعيد
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-12 flex-1 flex flex-col justify-center">
        <div className="bg-surface rounded-3xl p-8 md:p-12 shadow-xl border border-secondary/20 text-center animate-fade-in-up">
          <div className="w-24 h-24 mx-auto rounded-full bg-emerald-100 flex items-center justify-center mb-6 animate-scale-in">
            <CheckCircle2 className="w-14 h-14 text-emerald-600" />
          </div>

          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold text-sm mb-4">
            تم استلام طلبك بنجاح! 🎉
          </span>

          <h1 className="text-2xl md:text-3xl font-extrabold text-primary mb-4">
            شكراً لثقتك بنا!
          </h1>

          <p className="text-text-secondary text-base leading-relaxed mb-8 max-w-lg mx-auto">
            لقد تم تسجيل بياناتك بنجاح. فريق خدمة العملاء سيتصل بكِ قريباً عبر الهاتف أو الواتساب لتأكيد العنوان وموعد الشحن.
          </p>

          {/* Next Steps Box */}
          <div className="bg-accent-light/30 rounded-2xl p-6 text-right mb-8 space-y-4 border border-secondary/10">
            <h3 className="font-bold text-primary text-base flex items-center gap-2">
              <Truck className="w-5 h-5 text-secondary" />
              ماذا سيحدث بعد ذلك؟
            </h3>
            <ul className="space-y-3 text-sm text-text-secondary pr-4 border-r-2 border-secondary/30">
              <li>
                <strong>١. مكالمة التأكيد:</strong> سنتصل بكِ لتأكيد تفاصيل العنوان والولاية.
              </li>
              <li>
                <strong>٢. تجهيز الشحنة:</strong> نقوم بتغليف طلبك بعناية مع شركة التوصيل السريع.
              </li>
              <li>
                <strong>٣. الاستلام والدفع:</strong> فحص الشحنة عند الاستلام والدفع نقداً لمندوب التوصيل بكل أمان.
              </li>
            </ul>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://wa.me/96890000000?text=مرحباً، أود متابعة طلبي لقناع شد الوجه"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white px-7 py-3.5 rounded-xl font-bold transition-all shadow-md"
            >
              <MessageCircle className="w-5 h-5" />
              تواصل معنا واتساب للاستفسار
            </a>

            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-surface hover:bg-accent-light/40 text-primary border border-border px-7 py-3.5 rounded-xl font-semibold transition-all"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
              العودة للرئيسية
            </Link>
          </div>
        </div>
      </main>

      {/* Footer minimal */}
      <footer className="py-6 border-t border-border text-center text-xs text-text-muted">
        سلطنة عُمان 🇴🇲 — الدفع عند الاستلام — شحن سريع
      </footer>
    </div>
  );
}
