'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { Sparkles, SlidersHorizontal, ShieldCheck } from 'lucide-react';

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 5) percentage = 5;
    if (percentage > 95) percentage = 95;
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  }, [isDragging, handleMove]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  }, [isDragging, handleMove]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  return (
    <section className="section-padding bg-surface border-y border-border/60" id="results">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Header - Behance Style */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100/70 border border-emerald-300/70 text-emerald-800 text-xs sm:text-sm font-extrabold mb-3">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>تجربة واقعية غير مبالغ فيها</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#092119] mb-4 leading-tight">
            شاهدي{' '}
            <span className="inline-block bg-gradient-to-l from-emerald-600 to-teal-600 text-white px-3.5 py-1 rounded-xl shadow-sm">
              التحوّل الطبيعي
            </span>{' '}
            لخط الفك والذقن
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            اسحبي المقبض يميناً ويساراً لمقارنة التماسك الطبيعي وتحديد الفك مع الالتزام اليومي لمدة 30–45 دقيقة.
          </p>
        </div>

        {/* Interactive Comparison Container */}
        <div className="relative max-w-2xl mx-auto">
          <div
            ref={containerRef}
            className="relative aspect-square sm:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-2 border-gray-200 select-none cursor-ew-resize touch-none bg-gray-100"
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
          >
            {/* After Image (Full background) */}
            <div className="absolute inset-0 w-full h-full">
              <Image
                src="/images/jawline-after.jpg"
                alt="بعد الالتزام بقناع شد الوجه"
                fill
                className="object-cover pointer-events-none"
                priority
              />
              <span className="absolute top-4 left-4 bg-emerald-700/90 backdrop-blur-md text-white text-xs sm:text-sm font-black px-4 py-1.5 rounded-full shadow-lg border border-emerald-400/50 flex items-center gap-1.5">
                <span>بعد 4 أسابيع</span>
                <span>✨</span>
              </span>
            </div>

            {/* Before Image (Clipped layer) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <div className="relative w-full h-full" style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%' }}>
                <Image
                  src="/images/jawline-before.jpg"
                  alt="قبل استخدام قناع شد الوجه"
                  fill
                  className="object-cover pointer-events-none"
                  priority
                />
                <span className="absolute top-4 right-4 bg-rose-700/90 backdrop-blur-md text-white text-xs sm:text-sm font-black px-4 py-1.5 rounded-full shadow-lg border border-rose-400/50 flex items-center gap-1.5">
                  <span>قبل الاستخدام</span>
                  <span>⚠️</span>
                </span>
              </div>
            </div>

            {/* Draggable Divider Line & Knob */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_15px_rgba(0,0,0,0.4)] pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white text-primary border-2 border-emerald-600 shadow-2xl flex items-center justify-center cursor-grab active:cursor-grabbing pointer-events-auto">
                <SlidersHorizontal className="w-5 h-5 text-emerald-700 rotate-90" />
              </div>
            </div>
          </div>

          {/* Behance 3-Stat Metric Proof Bar */}
          <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-4 text-center">
            <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-200 shadow-sm">
              <div className="text-lg sm:text-2xl font-black text-emerald-700 font-mono">94%</div>
              <div className="text-[11px] sm:text-xs text-gray-600 font-bold mt-0.5">تماسك ملحوظ بالفك</div>
            </div>
            <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-200 shadow-sm">
              <div className="text-lg sm:text-2xl font-black text-emerald-700 font-mono">88%</div>
              <div className="text-[11px] sm:text-xs text-gray-600 font-bold mt-0.5">شد تدريجي للذقن</div>
            </div>
            <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-200 shadow-sm">
              <div className="text-lg sm:text-2xl font-black text-emerald-700 font-mono">100%</div>
              <div className="text-[11px] sm:text-xs text-gray-600 font-bold mt-0.5">طبيعي وبدون ألم</div>
            </div>
          </div>

          {/* Helper caption */}
          <div className="flex items-center justify-center gap-2 mt-4 text-xs sm:text-sm text-gray-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>صورة حقيقية لتحديد محيط الفك — النتائج تختلف بحسب طبيعة البشرة والالتزام اليومي</span>
          </div>
        </div>
      </div>
    </section>
  );
}
