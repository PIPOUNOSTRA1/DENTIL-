'use client';

import { useState, useEffect } from 'react';
import { ShoppingBag, ArrowUp } from 'lucide-react';

export default function StickyMobileCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA after scrolling past 300px and hide when near bottom/form
      const scrollY = window.scrollY;
      const form = document.getElementById('order-form');
      
      if (form) {
        const formRect = form.getBoundingClientRect();
        // If the form is currently in view, hide the sticky CTA so it doesn't overlap
        if (formRect.top < window.innerHeight && formRect.bottom > 0) {
          setIsVisible(false);
          return;
        }
      }

      setIsVisible(scrollY > 350);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToForm = () => {
    const form = document.getElementById('order-form');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-2xl px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden transition-all duration-300">
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <div className="flex flex-col shrink-0 text-right">
          <span className="text-[10px] text-gray-500 font-bold leading-tight">سعر العرض يبدأ من</span>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-black text-[#092119]">6.000</span>
            <span className="text-xs font-bold text-emerald-700">ر.ع</span>
          </div>
        </div>

        <button
          onClick={scrollToForm}
          className="flex-1 btn-primary py-3 px-4 text-sm sm:text-base font-black flex items-center justify-center gap-2 rounded-xl shadow-lg active:scale-95 transition-transform"
        >
          <ShoppingBag className="w-4 h-4 shrink-0" />
          <span className="truncate">اطلبي الآن — الدفع عند الاستلام</span>
        </button>
      </div>
    </div>
  );
}
