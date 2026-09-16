'use client';

import { AlertTriangle, CheckCircle2, ArrowLeft, Sparkles, ShieldAlert } from 'lucide-react';

export default function ProblemSection() {
  const problems = [
    {
      num: '[01]',
      title: 'ترهل اللغلوغ وضياع تحديد الفك',
      desc: 'ساعات العمل الطويلة والانحناء أمام شاشات الهواتف تضعف عضلات الرقبة والذقن وتسرع ترهلها قبل الأوان.',
    },
    {
      num: '[02]',
      title: 'الكريمات وحدها لا تكفي فيزيائياً',
      desc: 'مستحضرات العناية ترطب الطبقة السطحية فقط، بينما تحتاج العضلات المرتخية إلى شد ميكانيكي لرفعها وتثبيتها.',
    },
    {
      num: '[03]',
      title: 'تخوفات وخز الإبر والخيوط المؤلمة',
      desc: 'جلسات العيادات باهظة الثمن في عُمان، وتسبب كدمات وتورمات مزعجة مع نتائج مؤقتة تزول بسرعة.',
    },
  ];

  return (
    <section className="section-padding bg-[#F9F9FB] border-t border-gray-200" id="problem">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Behance Style Warning Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/80 text-rose-800 text-xs sm:text-sm font-bold mb-3 border border-rose-200">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>المشكلة التي تواجه أكثر من 80% من السيدات</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#092119] mb-3 leading-[1.25]">
            لماذا يفقد الوجه تحديده الطبيعي
            <span className="block text-transparent bg-clip-text bg-gradient-to-l from-rose-600 to-amber-600 mt-1">
              مع مرور الوقت؟
            </span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            الجاذبية الأرضية ووضعية الرقبة الخاطئة تسحب الأنسجة للأسفل باستمرار. إليكِ الأسباب الثلاثة الرئيسية:
          </p>
        </div>

        {/* 3 Behance Warning Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {problems.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-rose-100 hover:border-rose-300 shadow-lg hover:shadow-xl transition-all text-right relative overflow-hidden group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-black text-rose-700 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-200">
                  {item.num}
                </span>
                <div className="w-9 h-9 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600">
                  <ShieldAlert className="w-5 h-5" />
                </div>
              </div>
              <h3 className="text-base sm:text-lg font-black text-[#092119] mb-2 leading-snug">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Behance Highlight Solution Card */}
        <div className="bg-gradient-to-l from-[#092119] via-[#0E3327] to-[#092119] text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-emerald-500/30 text-right relative overflow-hidden">
          <div className="max-w-3xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>الحل البديل الذكي والمعتمد</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white leading-snug">
              قناع V-Line: إعادة تدريب عضلات الوجه على الرفع والتماسك
            </h3>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-2xl">
              يوفر القناع زاوية رفع فيزيائية مستمرة بزاوية 45°، تمنع تدلي اللغلوغ وتعيد رسم خط الفك بدقة دون الحاجة لأي وخز أو عمليات معقدة.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>نتائج تدريجية طبيعية 100%</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>ارتداء مريح وسهل أثناء النوم</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>استثمار يدوم لشهور طويلة</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
