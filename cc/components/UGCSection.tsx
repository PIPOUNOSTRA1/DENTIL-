'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play, Heart, Star, CheckCircle, Volume2 } from 'lucide-react';

interface UGCSample {
  id: string;
  name: string;
  city: string;
  timeAgo: string;
  caption: string;
  image: string;
  likes: string;
}

export default function UGCSection() {
  const [activePlay, setActivePlay] = useState<string | null>(null);

  const ugcPosts: UGCSample[] = [
    {
      id: 'ugc-1',
      name: 'مريم البلوشي',
      city: 'مسقط',
      timeAgo: 'منذ يومين',
      caption: 'بنات والله يفرق مع الانتظام! القناع جداً مريح وما يضغط عالأذن نهائياً والتحديد في الفك بان معي بسرعة 😍🇴🇲',
      image: '/images/review-1.jpg',
      likes: '1,240',
    },
    {
      id: 'ugc-2',
      name: 'أمل العامري',
      city: 'صلالة',
      timeAgo: 'منذ 5 أيام',
      caption: 'أفضل استثمار لروتيني الليلي.. ألبسه وقت القراءة أو قبل النوم وفتحات التهوية تخلي البشرة تتنفس ✨',
      image: '/images/real-product-side.jpg',
      likes: '890',
    },
    {
      id: 'ugc-3',
      name: 'ريمان الحوسني',
      city: 'صحار',
      timeAgo: 'منذ أسبوع',
      caption: 'الخامة ممتازة وقابلة للتعديل بسهولة.. وصلني الطلب خلال يومين والدفع عند الاستلام مع المندوب مريح جداً 👌',
      image: '/images/real-product-front.jpg',
      likes: '2,150',
    },
  ];

  return (
    <section className="section-padding bg-white border-t border-gray-200" id="ugc">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header - Behance Style */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 text-rose-700 text-xs sm:text-sm font-extrabold mb-3 border border-rose-200">
            <Heart className="w-4 h-4 fill-rose-500 text-rose-500 shrink-0" />
            <span>تجارب حقيقية من مجتمعنا في سلطنة عُمان</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#092119] mb-4 leading-tight">
            شاهدي تجارب وانطباعات{' '}
            <span className="inline-block bg-gradient-to-l from-emerald-600 to-teal-600 text-white px-3.5 py-1 rounded-xl shadow-sm">
              عميلاتنا في عُمان
            </span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            مشاركات واقعية من عميلاتنا في مختلف محافظات السلطنة بعد تجربة القناع الأصلي.
          </p>
        </div>

        {/* 9:16 Vertical Story / Reels Cards (Contained Mobile Width) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-sm md:max-w-4xl mx-auto">
          {ugcPosts.map((post) => {
            const isPlaying = activePlay === post.id;
            return (
              <div
                key={post.id}
                onClick={() => setActivePlay(isPlaying ? null : post.id)}
                className="group relative aspect-[9/16] rounded-3xl overflow-hidden shadow-xl border border-gray-200 bg-primary cursor-pointer transform transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
              >
                {/* Background Image */}
                <Image
                  src={post.image}
                  alt={post.name}
                  fill
                  className={`object-cover transition-transform duration-700 group-hover:scale-105 ${
                    isPlaying ? 'scale-105 filter brightness-90' : 'filter brightness-95'
                  }`}
                />

                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/40 pointer-events-none" />

                {/* Top User Info Bar */}
                <div className="absolute top-4 right-4 left-4 flex items-center justify-between z-10">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white text-xs font-bold shadow shrink-0">
                      {post.name.charAt(0)}
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1">
                        <span className="text-xs sm:text-sm font-bold text-white leading-snug">{post.name}</span>
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400 shrink-0" />
                      </div>
                      <span className="text-[11px] text-white/80 font-medium">{post.city} • {post.timeAgo}</span>
                    </div>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white shrink-0">
                    <Volume2 className="w-4 h-4" />
                  </div>
                </div>

                {/* Center Play Button Simulator */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div
                    className={`w-13 h-13 rounded-full bg-white/30 backdrop-blur-md border border-white/50 flex items-center justify-center transition-all ${
                      isPlaying ? 'opacity-0 scale-75' : 'opacity-90 group-hover:scale-110 group-hover:opacity-100'
                    }`}
                  >
                    <Play className="w-6 h-6 text-white fill-white translate-x-[-1px]" />
                  </div>
                </div>

                {/* Bottom Caption & Engagement */}
                <div className="absolute bottom-4 right-4 left-4 z-10 space-y-2 text-right">
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
                    ))}
                  </div>

                  <p className="text-xs sm:text-sm text-white/95 leading-relaxed font-normal">
                    {post.caption}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-white/20 text-xs text-white/85">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 shrink-0" />
                      {post.likes}
                    </span>
                    <span className="text-emerald-300 font-bold">شراء مؤكد ✓</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
