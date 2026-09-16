'use client';

import { Sparkles, Moon, Sliders, CheckCircle2 } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      icon: Sparkles,
      title: 'بشرة نظيفة ومهيأة',
      description: 'اغسلي وجهك بغسولك المعتاد وجففيه بلطف. يمكنك وضع السيروم المفضل لديكِ قبل الارتداء لتعزيز الامتصاص.',
      emotionalOutcome: 'إحساس بالانتعاش والنظافة',
    },
    {
      number: '02',
      icon: Sliders,
      title: 'تثبيت مريح ومخصص',
      description: 'ضعي تجويف الذقن في مكانه، ومرري الأذنين عبر الفتحات المخصصة، ثم ثبتي شريط الفيلكرو العلوي والخلفي بما يناسب راحتك.',
      emotionalOutcome: 'ثبات لطيف بدون أي ضغط مؤلم',
    },
    {
      number: '03',
      icon: Moon,
      title: 'استرخاء ونوم عميق',
      description: 'اتركي القناع لمدة ٣٠ إلى ٦٠ دقيقة أثناء القراءة أو تصفح هاتفك، أو نامي به طوال الليل ليدعم شد الملامح.',
      emotionalOutcome: 'استيقاظ بملامح مرتاحة ومحددة',
    },
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-background to-surface border-t border-border/60" id="how-to-use">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-secondary-dark font-bold text-xs sm:text-sm tracking-wider mb-2">
            بساطة متناهية
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary mb-3">
            طريقة الاستخدام في ٣ خطوات سهلة
          </h2>
          <p className="text-text-secondary text-base max-w-lg mx-auto">
            روتين بسيط يندمج بسلاسة مع وقت استرخائك اليومي دون أي مجهود إضافي.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative bg-background rounded-3xl p-7 border border-border/80 shadow-sm hover:shadow-md transition-all text-right flex flex-col justify-between group hover:border-secondary/40"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-3xl sm:text-4xl font-extrabold text-secondary/40 group-hover:text-secondary-dark transition-colors">
                      {step.number}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary-dark">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-primary mb-2">
                    {step.title}
                  </h3>

                  <p className="text-sm text-text-secondary leading-relaxed mb-4">
                    {step.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-border/60 flex items-center gap-2 text-xs font-bold text-secondary-dark">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{step.emotionalOutcome}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
