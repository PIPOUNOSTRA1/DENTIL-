'use client';

import Image from 'next/image';
import { Wind, Sliders, ShieldCheck, Sparkles } from 'lucide-react';

export default function ProductAnatomy() {
  const specs = [
    {
      num: '01',
      icon: Wind,
      title: 'شبكة التهوية الدائرية (Honeycomb Airflow)',
      subtitle: 'حماية كاملة من التعرق',
      desc: 'وسائد تهوية مسامية على جانبي الخدين تسمح بمرور الهواء وتمنع احتباس الحرارة، لتتمكني من ارتدائه طوال فترة النوم بانتعاش.',
    },
    {
      num: '02',
      icon: Sliders,
      title: 'نظام الشد المزدوج (Dual Lifting Strap)',
      subtitle: 'رفع ميكانيكي ثلاثي الأبعاد',
      desc: 'حزام رئيسي يرفع عضلات الوجه السفلية، مدعوم بحزام ثانوي قابل للتعديل يركز قوة الشد على منطقة الذقن المزدوج مباشرة.',
    },
    {
      num: '03',
      icon: Sparkles,
      title: 'فتحات الأذن الهندسية المريحة',
      subtitle: 'تفريغ كامل للضغط',
      desc: 'تصميم تشريحي يمنع أي احتكاك أو شد مؤلم على صيوان الأذن، مما يتيح لكِ الاستلقاء والنوم على الجانبين دون أي انزعاج.',
    },
    {
      num: '04',
      icon: ShieldCheck,
      title: 'خامة طبية ناعمة ومقاومة للتحسس',
      subtitle: 'آمنة 100% للبشرة الحساسة',
      desc: 'ألياف ليكرا مرنة تحتضن زوايا الوجه بنعومة دون ترك أي علامات احمرار، وقابلة للغسيل اليدوي المتكرر.',
    },
  ];

  return (
    <section className="section-padding bg-[#F8FAF9] border-y border-gray-200" id="visual-experience">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header - Behance Style */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block text-emerald-800 font-extrabold text-xs sm:text-sm tracking-wider uppercase mb-3 bg-emerald-100/70 px-4 py-1.5 rounded-full border border-emerald-300/70">
            الهندسة والتصميم التشريحي
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#092119] mb-4 leading-tight">
            نظرة مقربة على{' '}
            <span className="inline-block bg-gradient-to-l from-emerald-600 to-teal-600 text-white px-3.5 py-1 rounded-xl shadow-sm">
              تفاصيل القناع الأصلي
            </span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            تصوير واقعي ومباشر يكشف الجانب الداخلي المسامي ونظام التثبيت المزدوج الخارجي.
          </p>
        </div>

        {/* Real Product Overhead Showcase */}
        <div className="bg-white rounded-3xl p-4 sm:p-8 border border-gray-200 shadow-xl mb-12">
          <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-w-4xl mx-auto rounded-2xl overflow-hidden bg-gradient-to-b from-gray-50 to-gray-100 border border-gray-200">
            <Image
              src="/images/real-product-flat.jpg"
              alt="قناع شد الوجه الأصلي من الداخل والخارج"
              fill
              className="object-contain p-2 sm:p-6"
              priority
            />
          </div>

          {/* Behance Style Indicator Strip */}
          <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200 text-emerald-800 font-bold w-full sm:w-auto justify-center shadow-sm">
              <span className="font-mono bg-emerald-600 text-white text-[11px] px-2 py-0.5 rounded-md">01</span>
              <span>الوجه الداخلي: بطانة التهوية الدائرية المقاومة للتعرق</span>
            </div>
            <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl border border-gray-200 text-gray-800 font-bold w-full sm:w-auto justify-center shadow-sm">
              <span className="font-mono bg-gray-700 text-white text-[11px] px-2 py-0.5 rounded-md">02</span>
              <span>الوجه الخارجي: حزام الشد المزدوج وأشرطة الفيلكرو</span>
            </div>
          </div>
        </div>

        {/* 4 Feature Breakdown Cards with Behance Number Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {specs.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-200 shadow-sm hover:shadow-lg transition-all text-right space-y-4 hover:border-emerald-400 group relative overflow-hidden"
              >
                {/* Behance Number Badge & Top Row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-black text-sm text-emerald-700 bg-emerald-100/70 px-2.5 py-1 rounded-lg border border-emerald-200/80">
                      [{item.num}]
                    </span>
                    <span className="text-[11px] font-extrabold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                      {item.subtitle}
                    </span>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-black text-[#092119]">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
