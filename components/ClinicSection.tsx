'use client';

import React, { useState } from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Award, 
  ChevronLeft, 
  CheckCircle2, 
  Calendar, 
  MapPin, 
  Phone, 
  MessageCircle,
  Heart,
  Smile,
  Zap,
  Layers,
  Star,
  Users,
  Building2,
  Check,
  HelpCircle,
  Stethoscope,
  Sparkle
} from 'lucide-react';
import BeforeAfterGallery from './BeforeAfterGallery';

export default function ClinicSection() {
  const [formData, setFormData] = useState({ 
    name: '', 
    phone: '', 
    service: 'ابتسامة هوليوود وفينيرز (Veneers)', 
    time: 'صباحاً (08:30 - 13:00)',
    notes: '' 
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const treatments = [
    {
      title: 'ابتسامة هوليوود والفينيرز السويسري',
      desc: 'قشور خزفية E.max رقيقة وطبيعية جداً، تغلق الفراغات وتصحح اللون وتدوم أكثر من 15 سنة بدون تصبغ.',
      darja: '«ضحكة بيضاء وطبيعية 100%، تاكل وتشرب القهوة وماتتبدلش خلاص»',
      tag: 'تجميل الابتسامة',
      icon: Smile
    },
    {
      title: 'زراعة الأسنان الرقمية الموجهة (3D Implants)',
      desc: 'تعويض الأسنان المفقودة بزرعات تيتانيوم ألمانية وبدليل جراحي ثلاثي الأبعاد بدون جراحة مؤلمة وبدون خياطة.',
      darja: '«تركب سنانك في جلسة وحدة وبلا ماتحس بالوجع وترجع تاكل براحتك»',
      tag: 'زراعة فورية بدون ألم',
      icon: Zap
    },
    {
      title: 'التقويم الشفاف غير المرئي (Clear Aligners)',
      desc: 'قوالب شفافة لتعديل الأسنان المعوجة بدون أسلاك معدنية، تنزعها وقت الأكل والمناسبات وتواصل حياتك بثقة.',
      darja: '«تسقم سنانك بلا ما يفيق بيك حتى واحد، وبلا هذاك السلك لي يجرح»',
      tag: 'تقويم غير مرئي',
      icon: Layers
    },
    {
      title: 'علاج العصب المجهري وجراحة اللثة بالليزر',
      desc: 'تنظيف الجذور بأحدث الميكروسكوبات وقص وتوريد اللثة بالليزر البارد بدون نزيف لراحة فورية وتامة.',
      darja: '«تتهنى من وجع الضرسة نهائياً في جلسة وحدة وبأحدث أجهزة التخدير»',
      tag: 'راحة فورية',
      icon: Heart
    }
  ];

  const steps = [
    {
      num: '01',
      title: 'الاستقبال والاستشارة الودية',
      darja: '«نسمعولك ونفهمو واش راك حاب بالتدقيق وبلا زربة»',
      desc: 'جلسة مريحة في عيادتنا بممرات صالح نزار بباتنة للتعرف على حالتك ورغباتك والإجابة عن كل أسئلتك.'
    },
    {
      num: '02',
      title: 'المسح ثلاثي الأبعاد 3D',
      darja: '«سكانير رقمي في دقيقة وبلا هذيك العجينة لي تقلق»',
      desc: 'نأخذ مقاسات فمك بكاميرا رقمية مجهرية لنرسم خطة علاج رقمية بالغة الدقة بدون أي انزعاج.'
    },
    {
      num: '03',
      title: 'رؤية ابتسامتك الجديدة قبل البدء',
      darja: '«تشوف وجهك وسنانك الجداد في الشاشة قبل ما نمسو والو»',
      desc: 'نصمم شكل ابتسامتك ونعدلها معك حتى تكون راضياً 100% عن النتيجة المتوقعة.'
    },
    {
      num: '04',
      title: 'العلاج الدقيق بدون أي ألم',
      darja: '«خدمة متقونة على أيدي أخصائيين وتخرج فرحان»',
      desc: 'تنفيذ الإجراء باستخدام تخدير موضعي لطيف وخامات سويسرية وألمانية لضمان دقة تدوم لسنوات طويلة.'
    }
  ];

  const faqs = [
    {
      q: 'هل كاين وجع أثناء أو بعد العلاج؟',
      a: '«ماتخافش خلاص! في دينتيل نخدمو بأحدث تقنيات التخدير الموضعي اللطيف وأجهزة الليزر الهادئة، مرضانا كامل يقولونا بلي ما حسو بوالو وفاتو الجلسات في راحة تامة.»'
    },
    {
      q: 'شحال تدوم الفينيرز وسنان الخزف؟',
      a: '«نستعملو أجود أنواع السيراميك السويسري (E.max & Zirconia)، الخدمة متقونة ومضمونة وتدوم من 15 إلى 20 سنة مع النظافة والمتابعة الدورية.»'
    },
    {
      q: 'أين تقع العيادة تحديداً في باتنة؟',
      a: '«عيادتنا متواجدة في قلب مدينة باتنة: ممرات صالح نزار (Les Allées Salah Nezzar) - موقع استراتيجي سهل الوصول وقريب من وسائل النقل والمواقف.»'
    },
    {
      q: 'كيفاش ندير باش نحجز موعد وما نسناش بزايد؟',
      a: '«نظام المواعيد عندنا منظم بدقة 100%: تقدر تعمر الاستمارة التحت أو تبعتلنا ميساج في الواتساب، نحددولك الموعد الدقيق وماكاش سوايع الانتظار.»'
    }
  ];

  return (
    <section id="clinic-section" className="relative w-full bg-[#05070a] text-white py-14 sm:py-20 md:py-24 px-4 sm:px-6 md:px-16 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-2/3 right-1/3 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-20 sm:space-y-28 md:space-y-32">
        
        {/* 01: THE CLINIC (عن العيادة في ممرات صالح نزار - باتنة) */}
        <div className="pt-6">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-badge text-xs font-semibold uppercase tracking-wider mb-4 text-cyan-400">
              <Building2 className="w-3.5 h-3.5" />
              الجزائر • باتنة • ممرات صالح نزار
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white font-['Alexandria'] leading-tight mb-4 sm:mb-6">
              عيادة دينتيل: راحة فندقية، تعقيم ألماني، <span className="text-gradient-cyan">وعناية من القلب</span>
            </h2>
            <div className="bg-cyan-950/30 border border-cyan-500/30 px-6 py-3 rounded-2xl max-w-xl mb-6 shadow-lg">
              <p className="text-cyan-300 text-sm sm:text-base font-semibold">
                «في قلب باتنة (ممرات صالح نزار).. درنالك فضاء هادئ ونظيف باش تتهنى من الخوف وتعيش تجربة علاجية في قمة الراحة»
              </p>
            </div>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
              نحن لا نصلح الأسنان فحسب، بل نعيد إليك راحة البال وثقتك بابتسامتك. من أول خطوة تخطوها داخل عيادتنا بممرات صالح نزار، ستشعر بالفرق في النظافة، الهدوء، والمعاملة الإنسانية الراقية.
            </p>
          </div>

          {/* Key Clinic Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 font-['Alexandria']">
                علاج خالٍ تماماً من الألم
              </h3>
              <p className="text-cyan-400 text-xs font-semibold mb-3">
                «ماتخافش خلاص.. تخدير موضعي لطيف وبلا وجع»
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                أحدث تقنيات التخدير الموضعي المريح والمعدات الصوتية الهادئة التي تجعل جلستك العلاجية خفيفة بدون أي توتر.
              </p>
            </div>

            <div className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 font-['Alexandria']">
                تعقيم ألماني صارم 100%
              </h3>
              <p className="text-cyan-400 text-xs font-semibold mb-3">
                «صحتك ونظافة الأدوات خط أحمر عندنا»
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                أجهزة أوتوكلاف ألمانية من الفئة B مع تغليف معقم أحادي الاستخدام لكل مريض لضمان أعلى معايير السلامة العالمية.
              </p>
            </div>

            <div className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 font-['Alexandria']">
                احترام تام لموعدك
              </h3>
              <p className="text-cyan-400 text-xs font-semibold mb-3">
                «تجي في وقتك تدخل في وقتك.. ماكاش سوايع الانتظار»
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                نظام حجز مسبق مدروس ومخصص لكل مريض لتستفيد من كامل وقت الطبيب دون أي تأخير أو استعجال.
              </p>
            </div>
          </div>
        </div>

        {/* 02: BEFORE & AFTER INTERACTIVE GALLERY */}
        <div id="gallery-section">
          <BeforeAfterGallery />
        </div>

        {/* 03: TREATMENTS (العلاجات والخدمات الرئيسية) */}
        <div id="treatments-section">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-badge text-xs font-semibold uppercase tracking-wider mb-4 text-cyan-400">
              <Sparkles className="w-3.5 h-3.5" />
              علاجاتنا التخصصية في باتنة
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-['Alexandria'] leading-tight mb-4">
              أفضل الحلول الطبية والتجميلية المصممة خصيصاً لك
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              كل مريض حالة فريدة.. ندرس أدق تفاصيل فمك لنمنحك علاجاً مريحاً ونتيجة تدوم مدى الحياة.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {treatments.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div 
                  key={idx}
                  className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800 text-cyan-400 border border-white/5">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 font-['Alexandria']">
                      {item.title}
                    </h3>
                    <div className="bg-slate-950/60 border border-cyan-500/20 p-3 rounded-xl mb-3">
                      <p className="text-cyan-300 text-xs sm:text-sm font-semibold">
                        {item.darja}
                      </p>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center text-xs font-medium text-cyan-400">
                    <a href="#booking-section" className="flex items-center hover:text-cyan-300">
                      <span>احجز موعد لهذا العلاج</span>
                      <ChevronLeft className="w-4 h-4 mr-1 transition-transform group-hover:-translate-x-1" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 04: THE PATIENT JOURNEY (رحلة المريض في 4 خطوات سهلة) */}
        <div>
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-badge text-xs font-semibold uppercase tracking-wider mb-4 text-cyan-400">
              <Stethoscope className="w-3.5 h-3.5" />
              رحلتك معنا في 4 خطوات
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-['Alexandria'] leading-tight mb-4">
              كيف تمر زيارتك لعيادة دينتيل في ممرات صالح نزار؟
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              خطوات واضحة، تشخيص شفاف، وبدون أي مفاجآت أو إجراءات غير ضرورية.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, sIdx) => (
              <div key={sIdx} className="glass-panel p-7 rounded-2xl border border-white/5 relative flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 text-white flex items-center justify-center font-mono font-bold text-sm mb-5 shadow-lg shadow-cyan-500/20">
                    {step.num}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2 font-['Alexandria']">
                    {step.title}
                  </h4>
                  <div className="bg-slate-950/60 p-2.5 rounded-lg border border-cyan-500/20 mb-3">
                    <p className="text-cyan-300 text-xs font-semibold">
                      {step.darja}
                    </p>
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 05: ALGERIAN DARJA FAQS (الأسئلة الشائعة التي تهم المريض) */}
        <div id="faq-section" className="glass-panel p-5 sm:p-8 md:p-14 rounded-2xl sm:rounded-3xl border border-white/10 relative overflow-hidden">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-badge text-xs font-semibold mb-3 text-cyan-400">
              <HelpCircle className="w-3.5 h-3.5" />
              إجابات صريحة على استفساراتك
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white font-['Alexandria'] leading-tight mb-3">
              أسئلة يطرحها مرضانا في باتنة بصفة متكررة
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              إليك كل ما تريد معرفته قبل حجز موعدك لتبدأ زيارتك باطمئنان وراحة بال تامة.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-slate-950/70 p-6 rounded-2xl border border-white/5 space-y-3">
                <h4 className="text-base sm:text-lg font-bold text-white font-['Alexandria'] flex items-start gap-2">
                  <span className="text-cyan-400 font-mono">Q.</span>
                  <span>{faq.q}</span>
                </h4>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed pr-6 border-r-2 border-cyan-500/40">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 06: BOOK APPOINTMENT & WORKING HOURS (حجز موعد ومواعيد العمل في باتنة) */}
        <div id="booking-section" className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch glass-panel p-5 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl border border-white/10">
          
          {/* Info & Working Hours */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div>
              <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest block mb-2 font-mono">
                احجز استشارتك الآن في باتنة
              </span>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white font-['Alexandria'] leading-tight mb-4">
                تفضل بزيارتنا في ممرات صالح نزار واسترجع إشراقة ابتسامتك
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                طاقمنا جاهز لاستقبالك بكل محبة واحترافية. احجز موعدك الآن عبر الاستمارة أو راسلنا عبر الواتساب لتأكيد موعد يناسب جدولك.
              </p>
            </div>

            {/* Practical Info: Batna Location & Working Hours */}
            <div className="space-y-4 bg-slate-950/70 p-6 rounded-2xl border border-cyan-500/20 shadow-inner">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold text-white block">العنوان الدقيق في باتنة:</span>
                  <span className="text-xs text-slate-300 leading-relaxed block mt-0.5">
                    الجزائر، ولاية باتنة — ممرات صالح نزار (Les Allées Salah Nezzar)، عمارة النخيل (وسط المدينة، قرب المعالم الرئيسية ومحطة المواصلات).
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold text-white block">مواعيد وساعات العمل:</span>
                  <span className="text-xs text-slate-300 block mt-0.5">
                    من السبت إلى الخميس: 08:30 صباحاً إلى 18:30 مساءً <br />
                    (يوم الجمعة: راحة أسبوعية)
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold text-white block">الهاتف المباشر / واتساب:</span>
                  <div className="flex flex-wrap items-center gap-3 mt-1 text-xs font-mono text-cyan-400 font-bold" dir="ltr">
                    <span>+213 (0) 33 80 12 34</span>
                    <span>/</span>
                    <span>+213 (0) 550 12 34 56</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Button */}
            <a
              href="https://wa.me/213550123456?text=السلام%20عليكم،%20أريد%20حجز%20موعد%20استشارة%20في%20عيادة%20دينتيل%20(ممرات%20صالح%20نزار%20باتنة)"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury-outline w-full text-center hover:text-green-400 hover:border-green-500/40 py-3.5"
            >
              <MessageCircle className="w-5 h-5 text-green-400" />
              <span>تواصل فوري عبر الواتساب (WhatsApp Direct)</span>
            </a>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-6 bg-slate-950/90 border border-white/10 rounded-2xl p-5 sm:p-6 md:p-8 flex flex-col justify-center shadow-2xl">
            <h4 className="text-xl font-bold text-white mb-2 font-['Alexandria']">
              استمارة حجز موعد استشارة
            </h4>
            <p className="text-xs text-slate-400 mb-6">
              سيتصل بك مسؤول الاستقبال في عيادة دينتيل فوراً لتأكيد الموعد المناسب.
            </p>

            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 flex items-center justify-center mx-auto shadow-xl">
                  <Check className="w-8 h-8" />
                </div>
                <h5 className="text-2xl font-bold text-white font-['Alexandria']">تم استلام طلبك بنجاح!</h5>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xs mx-auto leading-relaxed">
                  شكراً لثقتك في عيادة دينتيل (ممرات صالح نزار، باتنة). سيتصل بك فريقنا خلال دقائق قليلة لتأكيد الموعد.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-300 font-medium mb-1">
                    الاسم واللقب
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: حسام شريف"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 font-medium mb-1">
                    رقم الهاتف (موبيليس / جيزي / أوريدو)
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="05 / 06 / 07 -- -- -- --"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors text-right"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 font-medium mb-1">
                    الخدمة أو العلاج المطلوب
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  >
                    <option value="ابتسامة هوليوود وفينيرز (Veneers)">ابتسامة هوليوود وفينيرز سيراميك (Veneers)</option>
                    <option value="زراعة الأسنان الرقمية الفورية">زراعة الأسنان الرقمية الفورية بدون ألم</option>
                    <option value="التقويم الشفاف غير المرئي (Aligners)">التقويم الشفاف غير المرئي (Aligners)</option>
                    <option value="علاج العصب والجذور في جلسة واحدة">علاج العصب والجذور في جلسة واحدة</option>
                    <option value="تبييض الأسنان وتوريد اللثة بالليزر">تبييض الأسنان وتوريد اللثة بالليزر</option>
                    <option value="استشارة وفحص عام شامل بالأشعة 3D">استشارة وفحص عام شامل بالأشعة 3D</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-300 font-medium mb-1">
                    الفترة المفضلة للحضور
                  </label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  >
                    <option value="صباحاً (08:30 - 13:00)">الفترة الصباحية (08:30 إلى 13:00)</option>
                    <option value="مساءً (14:00 - 18:30)">الفترة المسائية (14:00 إلى 18:30)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-300 font-medium mb-1">
                    ملاحظة أو استفسار خاص (اختياري)
                  </label>
                  <input
                    type="text"
                    placeholder="مثال: عندي وجع في ضرس العقل / حاب نسقم أسناني الأمامية.."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>
                <button type="submit" className="w-full btn-luxury mt-3 py-3.5">
                  <Calendar className="w-4 h-4" />
                  <span>تأكيد حجز الموعد في عيادة باتنة</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-8 sm:pt-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 text-xs text-slate-400 text-center sm:text-right">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>عيادة دينتيل لطب وجراحة وتجميل الأسنان — الجزائر، باتنة (ممرات صالح نزار)</span>
          </div>
          <div>
            جميع الحقوق محفوظة © {new Date().getFullYear()} DENTIL CLINIC BATNA
          </div>
        </div>

      </div>
    </section>
  );
}
