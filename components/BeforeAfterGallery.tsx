'use client';

import React, { useState } from 'react';
import { Sparkles, ArrowLeftRight, CheckCircle2, Star, Eye, ShieldCheck, MapPin } from 'lucide-react';

interface CaseItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  patientAge: string;
  location: string;
  darjaQuote: string;
  description: string;
  beforeDesc: string;
  afterDesc: string;
  beforeImg: string;
  afterImg: string;
  details: string[];
}

const REAL_ALGERIAN_CASES: CaseItem[] = [
  {
    id: 'hollywood-smile',
    title: 'ابتسامة هوليوود الطبيعية • فينيرز خزفي سويسري',
    category: 'تجميل وتعديل مظهر الابتسامة',
    duration: 'جلستان فقط (خلال 7 أيام)',
    patientAge: 'شابة (27 سنة)',
    location: 'باتنة • ممرات صالح نزار',
    darjaQuote: '«كنت نحشم نضحك في التصاور بسبب الفراغ والصفورية.. دوكا تبدلت حياتي وضحكتي رجعت تضوّي وبان مظهرها طبيعي 100%»',
    description: 'إغلاق الفراغ الأمامي (Diastema) وتوحيد لون الأسنان واستعادة التناسق التام بواسطة قشور فينيرز سويسرية رقيقة فائقة الشفافية ومقاومة للتصبغ.',
    beforeDesc: 'اصفرار وتصبغات، فراغ أمامي ملحوظ بين الثنايا، وتفاوت في أطوال حواف الأسنان.',
    afterDesc: 'بياض لؤلؤي سويسري طبيعي، إغلاق مثالي للفراغ، وتناغم هندسي متناسق مع ملامح الوجه.',
    beforeImg: '/cases/hollywood_before.jpg',
    afterImg: '/cases/hollywood_after.jpg',
    details: ['خزف E.max السويسري عالي النقاء', 'بدون حت جائر لطبقة المينا', 'مقاوم للشاي والقهوة مدى الحياة', 'ضمان سريري طويل الأمد']
  },
  {
    id: 'guided-implants',
    title: 'زراعة الأسنان الرقمية الموجهة 3D • تعويض الأسنان',
    category: 'جراحة وزراعة رقمية فورية',
    duration: 'جلسة واحدة للزراعة + تركيب فوري',
    patientAge: 'رجل (46 سنة)',
    location: 'ولاية خنشلة (قاصد عيادة باتنة)',
    darjaQuote: '«كنت نخاف بزايد من الجراحة والدم.. ركبت الزرعة في جلسة وحدة وبلا ما نحس بحتى وجع، وفي العشية كليت عادي وبلا قلق»',
    description: 'تعويض السن المفقود بزرعة تيتانيوم ألمانية معتمدة بواسطة الدليل الجراحي الرقمي ثلاثي الأبعاد بدون شق جراحي مؤلم وبدون خياطة.',
    beforeDesc: 'فقدان سن جانبي أثر سلباً على وظيفة المضغ وثقة المريض أثناء التبسم.',
    afterDesc: 'ثبات صخري مع تاج زيركونيوم مطابق تماماً للأسنان المجاورة ولثة وردية صحية.',
    beforeImg: '/cases/implant_before.jpg',
    afterImg: '/cases/implant_after.jpg',
    details: ['زرعات تيتانيوم ألمانية معتمدة طبياً', 'تخطيط مسبق بالدليل الجراحي 3D Guide', 'التئام فوري بدون انتفاخ أو نزيف', 'استرجاع القدرة على الأكل في نفس اليوم']
  },
  {
    id: 'clear-aligners',
    title: 'التقويم الشفاف غير المرئي • تصحيح تزاحم الأسنان',
    category: 'تقويم حديث بدون أسلاك معدنية',
    duration: '6 أشهر بقوالب طبية شفافة',
    patientAge: 'طالب جامعي (23 سنة)',
    location: 'جامعة باتنة 1',
    darjaQuote: '«سويت سناني بلا ما ندير هذاك السلك الحديدي المزعج.. صحابي في لافاك ما فاقوش قاع بلي راني داير تقويم»',
    description: 'تصحيح تزاحم وتراكب الأسنان الأمامية وتصحيح العضة بدون أي حاصرات معدنية مؤلمة بواسطة قوالب طبية شفافة قابلة للإزالة.',
    beforeDesc: 'تراكب وتزاحم شديد في الأسنان الأمامية العلوية والسفلية وصعوبة في تنظيفها.',
    afterDesc: 'اصطفاف هندسي مستقيم وتطابق مثالي في الإطباق وابتسامة عريضة جذابة.',
    beforeImg: '/cases/aligners_before.jpg',
    afterImg: '/cases/aligners_after.jpg',
    details: ['قوالب شفافة 100% غير مرئية للعين', 'إمكانية نزعها عند الأكل والمناسبات', 'بدون جروح اللثة أو آلام الأسلاك', 'جلسات متابعة دورية سريعة ومريحة']
  }
];

export default function BeforeAfterGallery() {
  const [activeCaseIndex, setActiveCaseIndex] = useState<number>(0);
  const [sliderPos, setSliderPos] = useState<number>(50); // percentage 0 - 100
  const activeCase = REAL_ALGERIAN_CASES[activeCaseIndex];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPos(Number(e.target.value));
  };

  return (
    <div className="w-full">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-xs font-semibold uppercase tracking-wider mb-4 text-cyan-400 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5" />
          <span>معرض الحالات الواقعية • عيادة دينتيل باتنة</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-['Alexandria'] leading-tight mb-4">
          شاهد التحول الحقيقي: <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500">صور قبل وبعد العلاج</span>
        </h2>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          صور عيادية حقيقية لمرضانا في باتنة. حرّك المؤشر التفاعلي يميناً ويساراً لمشاهدة الدقة الفائقة والفرق المذهل في الابتسامة.
        </p>
      </div>

      {/* Case Selector Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-7 sm:mb-10">
        {REAL_ALGERIAN_CASES.map((item, idx) => (
          <button
            key={item.id}
            onClick={() => {
              setActiveCaseIndex(idx);
              setSliderPos(50);
            }}
            className={`px-3.5 sm:px-7 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 ${
              activeCaseIndex === idx
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-lg shadow-cyan-500/30 scale-[1.03] sm:scale-105 ring-2 ring-cyan-400'
                : 'bg-slate-900/90 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
            }`}
          >
            <span>{item.title.split('•')[0]}</span>
            <span className="text-[10px] opacity-80 font-mono hidden sm:inline">({item.duration})</span>
          </button>
        ))}
      </div>

      {/* Interactive Visual Comparison Stage */}
      <div className="bg-slate-950/80 p-4 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-slate-800 relative overflow-hidden shadow-2xl backdrop-blur-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Visual Interactive Image Slider (Before / After) */}
          <div className="lg:col-span-7 relative">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden select-none border border-slate-700/80 shadow-2xl bg-black">
              
              {/* After Image (Background Layer) */}
              <img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}${activeCase.afterImg}`}
                alt={`${activeCase.title} - بعد العلاج`}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              {/* After Badge */}
              <div className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 z-10 pointer-events-none">
                <span className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-cyan-950/90 border border-cyan-400/60 text-cyan-300 text-[10px] sm:text-xs font-black shadow-lg backdrop-blur-md flex items-center gap-1 sm:gap-1.5">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span>بعد العلاج ✨</span>
                </span>
              </div>

              {/* Before Image Layer (Clipped by slider percentage) */}
              <div 
                className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
                style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
              >
                <img
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}${activeCase.beforeImg}`}
                  alt={`${activeCase.title} - قبل العلاج`}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Before Badge */}
                <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 z-10">
                  <span className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-amber-950/90 border border-amber-500/60 text-amber-300 text-[10px] sm:text-xs font-black shadow-lg backdrop-blur-md flex items-center gap-1 sm:gap-1.5">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-400" />
                    <span>قبل العلاج</span>
                  </span>
                </div>
              </div>

              {/* Vertical Divider Line with Drag Icon */}
              <div 
                className="absolute top-0 bottom-0 w-0.5 sm:w-1 bg-white shadow-[0_0_20px_rgba(255,255,255,1)] pointer-events-none z-20 flex items-center justify-center"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-950 border-2 border-cyan-400 text-cyan-400 flex items-center justify-center shadow-2xl -translate-x-1/2 cursor-ew-resize hover:scale-110 transition-transform">
                  <ArrowLeftRight className="w-4 h-4" />
                </div>
              </div>

              {/* Range Slider Invisible Overlay for Touch & Mouse Interaction */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={handleSliderChange}
                aria-label="المقارنة التفاعلية بين قبل وبعد"
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30 touch-pan-y"
              />
            </div>

            {/* Slider Guidance Bar */}
            <div className="flex items-center justify-between gap-2 text-[10px] sm:text-xs text-slate-400 mt-3 px-1 sm:px-2 font-medium">
              <span className="flex items-center gap-1 text-cyan-400 font-bold">
                ◀ اسحب لليسار (بعد)
              </span>
              <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[11px]">
                اسحب الخط للمقارنة
              </span>
              <span className="flex items-center gap-1 text-amber-400 font-bold">
                اسحب لليمين (قبل) ▶
              </span>
            </div>
          </div>

          {/* Case Detailed Information & Algerian Patient Review */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">
                <span>{activeCase.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1 text-slate-300">
                  <MapPin className="w-3 h-3 text-cyan-400" />
                  {activeCase.location}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white font-['Alexandria'] leading-snug">
                {activeCase.title}
              </h3>
              <div className="inline-flex items-center gap-2 mt-2 px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>علاج تم إنجازه في: <strong>{activeCase.duration}</strong></span>
              </div>
            </div>

            {/* Algerian Darja Testimonial Box */}
            <div className="bg-gradient-to-br from-cyan-950/40 via-slate-900/60 to-blue-950/40 border border-cyan-500/30 p-5 rounded-2xl relative shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-1 text-amber-400 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="text-xs text-slate-300 mr-2 font-bold font-['Alexandria']">
                  شهادة المريض ({activeCase.patientAge}):
                </span>
              </div>
              <p className="text-cyan-100 text-sm sm:text-base font-semibold leading-relaxed">
                {activeCase.darjaQuote}
              </p>
            </div>

            {/* Treatment Highlights */}
            <div className="space-y-2.5 pt-1">
              {activeCase.details.map((detail, dIdx) => (
                <div key={dIdx} className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs sm:text-sm text-slate-200 font-medium">
                    {detail}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button to Book Consultation */}
            <div className="pt-2">
              <a
                href="#booking-section"
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black text-sm font-black shadow-xl shadow-cyan-500/20 hover:scale-[1.02] transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>احجز موعد استشارة لحالتك في باتنة</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
