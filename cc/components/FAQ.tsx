'use client';

import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  q: string;
  a: string;
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      q: 'هل يعمل القناع فعلاً بدون الحاجة لحقن أو جراحة؟',
      a: 'نعم، يعتمد القناع على مبدأ الدعم والشد الميكانيكي المستمر (Physical Contouring). الجاذبية اليومية تسحب أنسجة الوجه للأسفل، والقناع يعمل كداعم فيزيائي مضاد يرفع الخدين والذقن للأعلى، مما يساعد الأنسجة والعضلات على التماسك وإعادة رسم محيط الفك بطريقة طبيعية وآمنة تماماً.',
    },
    {
      q: 'كم المدة الموصى بها يومياً ومتى ألاحظ الفرق؟',
      a: 'يُفضل ارتداؤه من 30 إلى 60 دقيقة يومياً وقت الراحة أو المساء، أو طوال فترة النوم. تبدأ معظم العميلات بملاحظة انتعاش وتماسك في محيط الوجه خلال الأسبوع الأول، بينما تظهر النتائج الأكثر وضوحاً في تحديد الفك والذقن بعد 3 إلى 4 أسابيع من الاستخدام المنتظم.',
    },
    {
      q: 'هل يناسب جميع أشكال ومقاسات الوجه؟ وهل يضغط على الأذن؟',
      a: 'القناع مصمم بمقاس حر مرن (Universal Fit) مع أشرطة فيلكرو عالية الجودة تمكنك من ضبط درجة الشد ومقاس الرأس بدقة متناهية. كما يحتوي على فتحات جانبية مدروسة تشريحياً لمنع أي ضغط مزعج على الأذنين.',
    },
    {
      q: 'كيف يمكنني غسيل القناع والاعتناء به؟',
      a: 'يمكن غسله يدوياً بكل سهولة بالماء الفاتر وقليل من الصابون اللطيف أو شامبو الأطفال، ثم تركه ليجف في الظل بشكل طبيعي. النسيج سريع الجفاف ويحافظ على مرونته العالية للاستخدام طويل الأمد.',
    },
    {
      q: 'كم يستغرق التوصيل داخل سلطنة عُمان؟ وما هي طريقة الدفع؟',
      a: 'التوصيل سريع ويشمل كافة محافظات وولايات سلطنة عُمان (مسقط، شمال وجنوب الباطنة، ظفار، الداخلية، الشرقية، الظاهرة، وغيرها) خلال 24 إلى 48 ساعة فقط. الدفع نقدياً عند الاستلام (COD) مع مندوب التوصيل بعد معاينة الطرد.',
    },
    {
      q: 'ماذا لو وصلني المنتج ووجدت به أي مشكلة أو عيب مصنعي؟',
      a: 'نحن نضمن جودة منتجاتنا بنسبة 100%. في حال وجود أي عيب مصنعي أو مشكلة بالمنتج، يحق لك استبدال المنتج مجاناً وبكل سلاسة من خلال التواصل المباشر مع فريق خدمة العملاء عبر الواتساب.',
    },
  ];

  return (
    <section className="section-padding bg-white border-t border-gray-200" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header - Behance Style */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100/70 text-emerald-800 text-xs sm:text-sm font-extrabold mb-3 border border-emerald-300/70">
            <HelpCircle className="w-4 h-4 text-emerald-600" />
            <span>إجابات واضحة لجميع تساؤلاتك</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#092119] mb-4 leading-tight">
            الأسئلة الشائعة{' '}
            <span className="inline-block bg-gradient-to-l from-emerald-600 to-teal-600 text-white px-3.5 py-1 rounded-xl shadow-sm">
              والمعلومات الهامة
            </span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-lg mx-auto leading-relaxed">
            كل ما تحتاجين معرفته عن قناع الشد، طريقة الاستخدام، والتوصيل في عُمان.
          </p>
        </div>

        {/* Accordion List with Behance Number Badges */}
        <div className="space-y-4">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all shadow-sm ${
                  isOpen
                    ? 'bg-[#F8FAF9] border-emerald-500 ring-2 ring-emerald-500/15'
                    : 'bg-white border-gray-200 hover:border-emerald-300'
                }`}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-5 sm:p-6 text-right flex items-center justify-between gap-4 font-black text-base sm:text-lg text-[#092119] hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-100/70 px-2.5 py-1 rounded-lg border border-emerald-200 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{item.q}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-emerald-600 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-emerald-700' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-gray-700 leading-relaxed border-t border-emerald-100 text-right animate-fade-in-up font-normal">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
