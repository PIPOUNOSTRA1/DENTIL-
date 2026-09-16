'use client';

import { Moon, Feather, SlidersHorizontal, ShieldCheck } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      num: '01',
      icon: Moon,
      title: 'استغلال ساعات النوم والراحة',
      feature: 'تصميم مريح بانحناءات مدروسة',
      benefit: 'يدعم شد ورفع أنسجة الوجه لساعات متواصلة بدون أي انشغال أو عناء.',
      emotionalOutcome: 'الاستيقاظ كل صباح بشعور متجدد من الانتعاش والجاذبية',
    },
    {
      num: '02',
      icon: Feather,
      title: 'ألياف ليكرا ناعمة تتنفس',
      feature: 'نسيج خفيف ومسامي مضاد للتعرق',
      benefit: 'يمنح بشرتك التهوية الطبيعية التامة ويمنع أي حساسية أو علامات ضغط.',
      emotionalOutcome: 'راحة تامة تجعلك تنسين أنك ترتدين شيئاً على وجهك',
    },
    {
      num: '03',
      icon: SlidersHorizontal,
      title: 'تحديد مخصص ومقاس مرن',
      feature: 'فيلكرو هندسي عالي التثبيت',
      benefit: 'يسمح لكِ بالتحكم بدقة في درجة الشد بما يتناسب تماماً مع شكل ومحيط وجهك.',
      emotionalOutcome: 'ثقة كاملة بأن القناع مصمم خصيصاً ليناسب ملامحك',
    },
    {
      num: '04',
      icon: ShieldCheck,
      title: 'بديل آمن وطبيعي 100%',
      feature: 'شد فيزيائي بدون أي كيماويات أو حقن',
      benefit: 'يجنبك مخاطر التورم ومواعيد العيادات ومصاريف الإجراءات الباهظة.',
      emotionalOutcome: 'راحة بال واطمئنان مع نتائج متدرجة وثابتة',
    },
  ];

  return (
    <section className="section-padding bg-white border-t border-gray-200" id="benefits">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header - Behance Style */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-emerald-800 font-extrabold text-xs sm:text-sm tracking-wider uppercase mb-3 bg-emerald-100/70 px-4 py-1.5 rounded-full border border-emerald-300/70">
            القيمة الحقيقية والأثر
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#092119] mb-4 leading-tight">
            لماذا تفضله{' '}
            <span className="inline-block bg-gradient-to-l from-emerald-600 to-teal-600 text-white px-3.5 py-1 rounded-xl shadow-sm">
              آلاف السيدات في عُمان؟
            </span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
            تحويل المزايا التقنية إلى تجربة يومية تشعرين بأثرها في كل نظرة إلى المرآة.
          </p>
        </div>

        {/* Benefits Grid with Behance Number Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {benefits.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div
                key={idx}
                className="bg-[#F8FAF9] rounded-3xl p-7 sm:p-8 border border-gray-200 shadow-sm hover:shadow-xl transition-all text-right space-y-4 hover:border-emerald-400 group relative overflow-hidden"
              >
                {/* Top Row: Icon + Badge + Number */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-black text-sm text-emerald-700 bg-emerald-100/80 px-2.5 py-1 rounded-lg border border-emerald-200">
                      [{b.num}]
                    </span>
                    <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100/60 px-3 py-1 rounded-full border border-emerald-200">
                      {b.feature}
                    </span>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100/70 text-emerald-800 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-black text-[#092119] mb-2">
                    {b.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-3">
                    {b.benefit}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-200/80 text-xs font-bold text-emerald-800 flex items-center gap-2 bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
                  <span>الأثر العاطفي: {b.emotionalOutcome}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
