'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Moon, Sparkles, Activity, CheckCircle2, ArrowLeft } from 'lucide-react';

export default function InteractiveExperience() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 'wear',
      title: '١. لحظة الارتداء والراحة',
      icon: Moon,
      tagline: 'خامة مسامية لا تشعرين بها على بشرتك',
      description: 'بفضل النسيج المسامي وبطانة التهوية الدائرية، يستقر القناع بنعومة تحت الذقن مع تفريغ الأذنين بحرية. يمكنكِ ارتداؤه أثناء تصفح هاتفك أو القراءة أو طوال الليل.',
      benefit: 'لا يترك علامات حمراء ويمنع التعرق',
      image: '/images/real-product-side.jpg',
    },
    {
      id: 'lift',
      title: '٢. المقاومة المستمرة للجاذبية',
      icon: Activity,
      tagline: 'دعم فيزيائي ذكي لأنسجة الفك والذقن',
      description: 'حزام الشد المزدوج يوفر سحباً مدروساً للأعلى بزاوية 45°، مما يرفع ضغط الجاذبية اليومي عن عضلات الوجه السفلية ويساعد في تقليل انتفاخ الذقن المزدوج.',
      benefit: 'تنشيط مستمر وتصريف طبيعي للانتفاخ الصباحي',
      image: '/images/real-product-front.jpg',
    },
    {
      id: 'result',
      title: '٣. الاستيقاظ بوجه مشدود ومحدد',
      icon: Sparkles,
      tagline: 'استيقظي بملامح مرتاحة وثقة متجددة',
      description: 'عند إزالة القناع صباحاً، ستشعرين بالفرق الفوري في تماسك محيط الفك والخدين. ومع الانتظام لعدة أسابيع، تعتاد العضلات والأنسجة على هذا التحديد الطبيعي.',
      benefit: 'مظهر شبابي منحوت يبرز جمالك الطبيعي',
      image: '/images/jawline-after.jpg',
    },
  ];

  const current = steps[activeStep];
  const StepIcon = current.icon;

  return (
    <section className="section-padding bg-gradient-to-b from-background to-accent-light/40" id="experience">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-block text-secondary-dark font-bold text-xs sm:text-sm tracking-wider mb-2">
            عايشي التجربة بنفسك
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary mb-3">
            كيف تعيشين تجربة الشد خطوة بخطوة؟
          </h2>
          <p className="text-text-secondary text-base max-w-xl mx-auto">
            اضغطي على المراحل بالأسفل لتكتشفي ما الذي يحدث لوجهك منذ اللحظة الأولى لارتداء القناع الأصلي.
          </p>
        </div>

        {/* Interactive Tabs */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-2xl mx-auto mb-10">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStep === idx;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(idx)}
                className={`flex flex-col items-center gap-2 p-3 sm:p-4 rounded-2xl border transition-all text-center ${
                  isActive
                    ? 'bg-primary text-white border-primary shadow-lg scale-105'
                    : 'bg-surface text-primary border-border hover:border-secondary/40'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center ${
                    isActive ? 'bg-secondary text-white' : 'bg-accent-light text-secondary-dark'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs sm:text-sm font-bold line-clamp-1">{step.title}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Display Card */}
        <div className="bg-surface rounded-3xl p-6 sm:p-10 border border-border/80 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-all">
          <div className="lg:col-span-7 space-y-5 text-right">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/10 text-secondary-dark text-xs font-bold">
              <StepIcon className="w-4 h-4 text-secondary-dark" />
              <span>{current.tagline}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-primary">
              {current.title}
            </h3>

            <p className="text-text-secondary text-base sm:text-lg leading-relaxed">
              {current.description}
            </p>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-accent-light/60 border border-secondary/20 text-primary">
              <CheckCircle2 className="w-5 h-5 text-secondary-dark shrink-0" />
              <span className="font-semibold text-sm">{current.benefit}</span>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  const form = document.getElementById('order-form');
                  form?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-secondary-dark hover:text-primary font-bold text-sm group"
              >
                <span>ابدئي تجربتك اليوم مع الدفع عند الاستلام</span>
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full aspect-square max-w-sm rounded-2xl overflow-hidden shadow-lg border border-border">
              <Image
                src={current.image}
                alt={current.title}
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
