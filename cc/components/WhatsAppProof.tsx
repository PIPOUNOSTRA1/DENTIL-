'use client';

import Image from 'next/image';
import { MessageSquare, CheckCheck, Play, Mic, Star, Sparkles, ShieldCheck } from 'lucide-react';

export default function WhatsAppProof() {
  const reviews = [
    {
      name: 'أم فيصل الشحي',
      city: 'مسقط (السيب)',
      date: 'اليوم، 4:15 م',
      avatar: '/images/review-1.jpg',
      rating: 5,
      text: 'مساء الخير.. حبيت أشكركم على القناع، بصراحة كنت متخوفة يضايق أذني وقت النوم بس فتحات الأذن مريحة جداً، وبعد أسبوعين التحديد صار واضح وايد في الصور بدون لغلوغ 🇴🇲🤍',
      isVerified: true,
    },
    {
      name: 'مريم البلوشي',
      city: 'صحار',
      date: 'أمس، 7:30 م',
      avatar: null,
      initial: 'م.ب',
      rating: 5,
      text: 'وصلني المندوب اليوم واستلمت طلبي، عاينت القناع قبل الدفع كما وعدتونا وخامته ما شاء الله أصلية وناعمة، والشبكة المسامية ما تسوي أي حرارة. شكراً على المصداقية وسرعة التوصيل 👏🏻',
      isVerified: true,
    },
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-[#F9F9FB] to-white border-t border-gray-200" id="whatsapp-proof">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs sm:text-sm font-bold mb-3 border border-emerald-200">
            <MessageSquare className="w-4 h-4 text-emerald-600" />
            <span>تجارب ومحادثات حقيقية من سلطنة عُمان 🇴🇲</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#092119] mb-3 leading-tight">
            ماذا تقول زبوناتنا بعد التجربة؟
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            محادثات مباشرة وآراء عفوية شاركتها معنا عميلاتنا عبر واتساب بعد استلام واستخدام قناع V-Line الأصلي.
          </p>
        </div>

        {/* The Dual Mockup Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Right/Main: Realistic WhatsApp Chat Mockup Card */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="w-full max-w-md bg-[#EFEAE2] rounded-3xl overflow-hidden shadow-2xl border-4 border-gray-800 relative">
              
              {/* WhatsApp Header */}
              <div className="bg-[#075E54] text-white p-3.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/40">
                    <Image src="/images/review-1.jpg" alt="زبونة" fill className="object-cover" />
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold flex items-center gap-1.5">
                      <span>أم فيصل • مسقط</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    </div>
                    <span className="text-[11px] text-emerald-100">متصل الآن</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[10px] bg-[#128C7E] px-2.5 py-1 rounded-full text-emerald-100">
                  <ShieldCheck className="w-3 h-3" />
                  <span>طلب مؤكد 🇴🇲</span>
                </div>
              </div>

              {/* Chat Body */}
              <div className="p-4 space-y-3.5 text-right text-xs sm:text-sm">
                
                {/* Date indicator */}
                <div className="text-center">
                  <span className="bg-white/80 text-gray-500 text-[10px] px-3 py-1 rounded-full shadow-sm font-medium">
                    اليوم
                  </span>
                </div>

                {/* Incoming Message 1 */}
                <div className="bg-white rounded-2xl rounded-tr-none p-3 shadow-sm max-w-[85%] mr-auto space-y-1 text-[#111B21]">
                  <p className="leading-relaxed">
                    مرحباً حبيبتي، حبيت أطمنك إن القناع وصلني قبل يومين بالظبط من الطلب 🤍
                  </p>
                  <span className="text-[10px] text-gray-400 flex items-center justify-end">
                    3:42 م
                  </span>
                </div>

                {/* Voice Note Simulation */}
                <div className="bg-white rounded-2xl rounded-tr-none p-3 shadow-sm max-w-[85%] mr-auto space-y-1">
                  <div className="flex items-center gap-3">
                    <button 
                      aria-label="تشغيل الرسالة الصوتية"
                      className="w-8 h-8 rounded-full bg-[#128C7E] text-white flex items-center justify-center shrink-0 shadow-sm"
                    >
                      <Play className="w-4 h-4 fill-white ml-0.5" />
                    </button>
                    <div className="flex-1 space-y-1">
                      {/* Fake Sound Wave */}
                      <div className="flex items-center gap-0.5 h-4">
                        {[40, 70, 30, 90, 60, 45, 80, 100, 50, 75, 40, 85, 30, 60, 90, 40].map((h, i) => (
                          <div 
                            key={i} 
                            style={{ height: `${h}%` }} 
                            className={`w-1 rounded-full ${i < 6 ? 'bg-[#128C7E]' : 'bg-gray-300'}`}
                          />
                        ))}
                      </div>
                      <div className="flex justify-between text-[10px] text-gray-400 font-sans">
                        <span>0:38</span>
                        <Mic className="w-3 h-3 text-[#128C7E]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Incoming Message 2 with Real Photo */}
                <div className="bg-white rounded-2xl rounded-tr-none p-2.5 shadow-sm max-w-[85%] mr-auto space-y-2">
                  <div className="relative aspect-video rounded-xl overflow-hidden border border-gray-100">
                    <Image src="/images/real-product-side.jpg" alt="صورة الزبونة للقناع" fill className="object-cover" />
                  </div>
                  <p className="text-xs text-[#111B21] leading-relaxed px-1">
                    هذي صورته وأنا لابسته قبل أنام.. مريح وخامته أصلية والتحديد بدأ يفرق معي وايد ماشاء الله 😍👏🏻
                  </p>
                  <span className="text-[10px] text-gray-400 flex items-center justify-end">
                    3:45 م
                  </span>
                </div>

                {/* Outgoing Store Response */}
                <div className="bg-[#D9FDD3] rounded-2xl rounded-tl-none p-3 shadow-sm max-w-[80%] ml-auto space-y-1 text-[#111B21]">
                  <p className="leading-relaxed">
                    ألف عافية يا رب حبيبتي، تتهني فيه ويسعدنا دائماً رضاكِ وخدمتكِ بأفضل جودة! 🌸
                  </p>
                  <div className="flex items-center justify-end gap-1 text-[10px] text-gray-400">
                    <span>3:47 م</span>
                    <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb]" />
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* Left: Customer Verified Review Cards */}
          <div className="lg:col-span-5 space-y-4 text-right">
            <div className="inline-flex items-center gap-2 text-xs font-black text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>تقييمات موثوقة من سيدات السلطنة</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-[#092119]">
              ثقة مبنية على نتائج ملموسة وراحة حقيقية
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              انضمي لأكثر من 5,000 عميلة في مختلف محافظات السلطنة استبدلن الجلسات المؤلمة بروتين منزلي مريح وطبيعي.
            </p>

            <div className="space-y-4 pt-2">
              {reviews.map((rev, idx) => (
                <div 
                  key={idx} 
                  className="bg-white p-5 rounded-2xl border border-gray-200 shadow-md hover:shadow-lg transition-all"
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-2.5">
                      {rev.avatar ? (
                        <div className="relative w-10 h-10 rounded-full overflow-hidden border border-emerald-300">
                          <Image src={rev.avatar} alt={rev.name} fill className="object-cover" />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-xs">
                          {rev.initial}
                        </div>
                      )}
                      <div>
                        <h4 className="font-bold text-sm text-[#092119]">{rev.name}</h4>
                        <span className="text-[11px] text-gray-500">{rev.city}</span>
                      </div>
                    </div>

                    <div className="flex text-amber-400 gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-normal">
                    {rev.text}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
