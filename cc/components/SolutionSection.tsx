'use client';

import Image from 'next/image';
import { ShoppingBag, ArrowUp, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function SolutionSection() {
  const scrollToForm = () => {
    const form = document.getElementById('order-form');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const steps = [
    {
      num: '01',
      title: 'تثبيت تجويف الذقن',
      desc: 'ضعي القاعدة الداعمة تحت الذقن مباشرة مع تمرير الأذنين عبر الفتحات المريحة.',
      benefit: 'ثبات فوري ومريح 100%',
    },
    {
      num: '02',
      title: 'سحب الأشرطة للأعلى بزاوية 45°',
      desc: 'اسحبي الحزامين الجانبيين باتجاه أعلى الرأس لرفع عضلات الفك المترهلة للأعلى فوراً.',
      benefit: 'رفع ميكانيكي ملحوظ من اللحظة الأولى',
    },
    {
      num: '03',
      title: 'إغلاق الفيلكرو والاسترخاء',
      desc: 'ثبتي الشريط بدرجة الشد التي تناسبك وارتديه من 30–60 دقيقة أو طوال فترة النوم.',
      benefit: 'يعمل أثناء نومك دون أي انشغال',
    },
  ];

  return (
    <section className="section-padding bg-white" id="how-it-works">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Real Photo Demonstration (Front View Straps) */}
          <div className="lg:col-span-6 flex justify-center order-2 lg:order-1">
            <div className="relative w-full max-w-[460px]">
              <div className="relative aspect-[4/5] sm:aspect-square rounded-3xl overflow-hidden shadow-2xl border-2 border-emerald-100 bg-emerald-50">
                <Image
                  src="/images/real-product-front.jpg"
                  alt="طريقة سحب وشد حزام الوجه للأعلى"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#092119]/80 via-transparent to-transparent pointer-events-none" />
                
                {/* Floating caption on image */}
                <div className="absolute bottom-5 right-5 left-5 text-white text-right">
                  <div className="inline-flex items-center gap-1.5 bg-emerald-600 text-white text-xs font-extrabold px-3 py-1 rounded-full mb-1.5">
                    <ArrowUp className="w-3.5 h-3.5 stroke-[3]" />
                    <span>سحب وتثبيت مباشر</span>
                  </div>
                  <p className="text-sm font-bold leading-snug">
                    شاهدي كيف ترفع الأشرطة ترهل اللغلوغ للأعلى بمجرد الشد والتثبيت
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Steps & Direct Response Copy */}
          <div className="lg:col-span-6 space-y-8 text-right order-1 lg:order-2">
            <div>
              <span className="inline-block text-emerald-800 font-extrabold text-xs sm:text-sm tracking-wider uppercase mb-3 bg-emerald-100/70 px-3.5 py-1.5 rounded-full border border-emerald-300/70">
                طريقة الاستخدام البسيطة
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#092119] leading-tight">
                ٣ خطوات سهلة{' '}
                <span className="inline-block bg-gradient-to-l from-emerald-600 to-teal-600 text-white px-3.5 py-1 rounded-xl shadow-sm mt-1">
                  للحصول على خط فك منحوت
                </span>
              </h2>
            </div>

            {/* 3 Step Cards - Behance Style */}
            <div className="space-y-4">
              {steps.map((s) => (
                <div
                  key={s.num}
                  className="p-5 sm:p-6 rounded-2xl bg-[#F8FAF9] border border-gray-200 hover:border-emerald-400 hover:shadow-md transition-all flex items-start gap-4 text-right group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white font-black font-mono text-lg flex items-center justify-center shrink-0 shadow-md">
                    {s.num}
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <h3 className="font-black text-base sm:text-lg text-[#092119]">{s.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-800 pt-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>{s.benefit}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Fast Order Trigger */}
            <div className="pt-2">
              <button
                onClick={scrollToForm}
                className="w-full sm:w-auto cta-button text-base px-8 py-4 shadow-xl flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>احصلي على القناع الأصلي الآن (الدفع عند الاستلام) 🇴🇲</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
