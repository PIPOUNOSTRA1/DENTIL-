'use client';

import Image from 'next/image';
import { Star, ShieldCheck, CheckCircle2, ThumbsUp } from 'lucide-react';

interface Review {
  name: string;
  city: string;
  rating: number;
  text: string;
  date: string;
  image?: string;
}

export default function SocialProof() {
  const reviews: Review[] = [
    {
      name: 'فاطمة الزدجالي',
      city: 'مسقط (الخوض)',
      rating: 5,
      date: 'منذ ٣ أيام',
      text: 'بصراحة كنت مترددة بالبداية لأني جربت تمارين وما فادتني، لكن بعد أسبوعين من لبس القناع وقت المساء خط الفك صار أوضح بكثير وزوجي لاحظ الفرق! القماش ناعم جداً وما يسبب حساسية.',
      image: '/images/review-1.jpg',
    },
    {
      name: 'زينب الشحي',
      city: 'صحار',
      rating: 5,
      date: 'منذ أسبوع',
      text: 'التوصيل كان سريع جداً، طلبت قطعتين لي ولأختي واستلمنا من المندوب ودفعنا كاش. الفيلكرو قوي ويتحكم بالمقاس بسهولة. منتج ممتاز مقارنة بأسعار العيادات الخيالية.',
    },
    {
      name: 'منى المعمري',
      city: 'صلالة',
      rating: 5,
      date: 'منذ ١٠ أيام',
      text: 'أفضل شي إنه ما يضغط على الأذن وقت النوم، خفيف ومريح وما تحسين فيه. التحديد يبدأ يبان بعد أول أسبوع مع الاستمرار.',
    },
    {
      name: 'أسماء اليعقوبي',
      city: 'نزوى',
      rating: 5,
      date: 'منذ أسبوعين',
      text: 'ممتاز جداً لمنطقة اللغلوغ أو الذقن المزدوج.. شفت نصيحة عنه واشتريت عرض الـ 3 قطع، التغليف راقي والمعاملة ممتازة.',
    },
  ];

  return (
    <section className="section-padding bg-[#F8FAF9] border-t border-gray-200" id="reviews">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header - Behance Style */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100/70 text-emerald-800 text-xs sm:text-sm font-extrabold mb-3 border border-emerald-300/70">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>آراء وتقييمات موثقة من سلطنة عُمان</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#092119] mb-4 leading-tight">
            ماذا تقول السيدات بعد{' '}
            <span className="inline-block bg-gradient-to-l from-emerald-600 to-teal-600 text-white px-3.5 py-1 rounded-xl shadow-sm">
              تجربة القناع؟
            </span>
          </h2>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <span className="font-extrabold text-[#092119]">4.9 من 5</span>
            <span>(استناداً إلى أكثر من 500 تقييم موثق في عُمان)</span>
          </div>
        </div>

        {/* Reviews Grid with Behance Number Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-200 shadow-sm flex flex-col justify-between text-right space-y-4 hover:border-emerald-400 hover:shadow-lg transition-all"
            >
              <div className="space-y-3">
                {/* Behance Number + Rating + Date */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      0{idx + 1}
                    </span>
                    <div className="flex text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                  <span className="text-xs text-gray-400 font-medium">{rev.date}</span>
                </div>

                <p className="text-sm text-gray-700 leading-relaxed font-normal">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              {/* Reviewer Profile */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  {rev.image ? (
                    <div className="relative w-10 h-10 rounded-full overflow-hidden border border-emerald-300">
                      <Image src={rev.image} alt={rev.name} fill className="object-cover" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 font-bold text-sm flex items-center justify-center">
                      {rev.name.charAt(0)}
                    </div>
                  )}
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#092119]">{rev.name}</h4>
                    <p className="text-[11px] text-gray-500">{rev.city}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 text-[11px] text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full font-bold border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  مشتري مؤكد ✓
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
