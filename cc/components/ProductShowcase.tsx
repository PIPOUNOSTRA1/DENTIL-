'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Sparkles, Shield, Check, ZoomIn } from 'lucide-react';

export default function ProductShowcase() {
  const [activeImage, setActiveImage] = useState(0);

  const gallery = [
    {
      src: '/images/real-product-side.jpg',
      title: 'الارتداء الجانبي وتفريغ الأذن',
      desc: 'انسيابية كاملة حول الرأس مع فتحة خاصة تمنع أي ضغط على غضروف الأذن.',
    },
    {
      src: '/images/real-product-front.jpg',
      title: 'الشد المزدوج لمنطقة الذقن واللغلوغ',
      desc: 'أشرطة جانبية متينة ترفع عضلات الوجه للأعلى بزاوية مدروسة ومريحة.',
    },
    {
      src: '/images/real-product-flat.jpg',
      title: 'تصميم الوجهين: شبكة التهوية الدائرية',
      desc: 'البطانة الداخلية مزودة بدوائر تهوية مسامية تمنع احتباس الحرارة أو التعرق.',
    },
    {
      src: '/images/jawline-after.jpg',
      title: 'تحديد ملموس لمحيط الفك',
      desc: 'نتائج تدريجية طبيعية ومستمرة مع الانتظام اليومي لمدة ٣٠–٤٥ دقيقة.',
    },
  ];

  return (
    <section className="section-padding bg-white border-t border-gray-200" id="showcase">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header - Behance Style */}
        <div className="text-center mb-12">
          <span className="inline-block text-emerald-800 font-extrabold text-xs sm:text-sm tracking-wider uppercase mb-3 bg-emerald-100/70 px-4 py-1.5 rounded-full border border-emerald-300/70">
            معرض الصور الحقيقية
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#092119] mb-3 leading-tight">
            شاهدي القناع من{' '}
            <span className="inline-block bg-gradient-to-l from-emerald-600 to-teal-600 text-white px-3.5 py-1 rounded-xl shadow-sm">
              جميع الزوايا
            </span>
          </h2>
          <p className="text-gray-600 text-base max-w-lg mx-auto leading-relaxed">
            تصوير واقعي للمنتج الذي ستستلمينه بين يديك في سلطنة عُمان.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Large Image */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
              <Image
                src={gallery[activeImage].src}
                alt={gallery[activeImage].title}
                fill
                className="object-cover transition-all duration-500"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#092119]/90 via-[#092119]/50 to-transparent p-6 text-white text-right">
                <div className="inline-block font-mono font-bold text-xs bg-emerald-600 text-white px-2 py-0.5 rounded-md mb-1.5">
                  0{activeImage + 1}
                </div>
                <h4 className="font-black text-lg mb-1">{gallery[activeImage].title}</h4>
                <p className="text-xs text-white/90 leading-relaxed">{gallery[activeImage].desc}</p>
              </div>
            </div>
          </div>

          {/* Thumbnails & Bullet Points */}
          <div className="lg:col-span-5 space-y-4 text-right">
            <div className="grid grid-cols-4 gap-3 mb-6">
              {gallery.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImage === idx
                      ? 'border-emerald-600 ring-2 ring-emerald-600/30 scale-105 shadow-md'
                      : 'border-gray-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <Image src={item.src} alt={item.title} fill className="object-cover" />
                  <span className="absolute bottom-1 right-1 font-mono text-[10px] font-bold bg-black/60 text-white px-1.5 rounded">
                    0{idx + 1}
                  </span>
                </button>
              ))}
            </div>

            <div className="space-y-3 bg-[#F8FAF9] p-5 sm:p-6 rounded-3xl border border-gray-200 shadow-sm">
              <h4 className="font-black text-base text-[#092119] mb-2">مواصفات القناع الأصلي:</h4>
              <ul className="space-y-3 text-xs sm:text-sm text-gray-700">
                <li className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span><strong className="text-[#092119]">اللون:</strong> أخضر زمردي مع بطانة داخلية رمادية مسامية</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span><strong className="text-[#092119]">نظام التثبيت:</strong> فيلكرو عالي المتانة قابل لتعديل المقاس بدقة</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span><strong className="text-[#092119]">فتحات الأذن:</strong> فتحتان تشريحيتان لراحة الرأس والأذنين</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span><strong className="text-[#092119]">العناية:</strong> قابل للغسيل اليدوي بالماء الفاتر ويجف سريعاً</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
