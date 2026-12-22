'use client';

import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { 
  Sparkles, 
  MapPin, 
  Phone, 
  MessageCircle, 
  Calendar, 
  ShieldCheck, 
  Clock, 
  ChevronDown, 
  ArrowLeft,
  Smile,
  Zap,
  Award
} from 'lucide-react';
import ScrollVideoEngine from '@/components/ScrollVideoEngine';
import ClinicSection from '@/components/ClinicSection';

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      lenis.destroy();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="relative min-h-screen bg-[#05070a] text-white selection:bg-cyan-500 selection:text-black">
      {/* Fixed Luxury Navigation Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-[#05070a]/90 backdrop-blur-xl border-b border-cyan-950/40 py-3.5 shadow-2xl shadow-cyan-950/20' 
            : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Brand Logo & Location */}
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/25 ring-1 ring-cyan-400/30">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-wide font-['Alexandria'] text-white">
                  دِينتِيل
                </span>
                <span className="text-xs font-light text-cyan-400 tracking-widest uppercase">
                  DENTIL
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                <MapPin className="w-3 h-3 text-cyan-400" />
                باتنة • ممرات صالح نزار
              </p>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-300">
            <button 
              onClick={() => scrollToSection('scroll-hero')} 
              className="hover:text-cyan-400 transition-colors"
            >
              الرحلة التفاعلية 3D
            </button>
            <button 
              onClick={() => scrollToSection('treatments-section')} 
              className="hover:text-cyan-400 transition-colors"
            >
              علاجاتنا وخدماتنا
            </button>
            <button 
              onClick={() => scrollToSection('gallery-section')} 
              className="hover:text-cyan-400 transition-colors"
            >
              قبل وبعد (الحالات الحقيقية)
            </button>
            <button 
              onClick={() => scrollToSection('faq-section')} 
              className="hover:text-cyan-400 transition-colors"
            >
              الأسئلة الشائعة
            </button>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/213555000000"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 text-xs font-bold transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>واتساب العيادة</span>
            </a>

            <button
              onClick={() => scrollToSection('booking-section')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black text-xs font-black shadow-lg shadow-cyan-500/20 hover:scale-105 transition-all"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>احجز استشارتك</span>
            </button>
          </div>
        </div>
      </header>

      {/* 01: 3D Interactive Video Scroll Engine */}
      <div id="scroll-hero" className="relative">
        <ScrollVideoEngine
          totalFrames={593}
          framePathBuilder={(idx) => `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/frames_webp/frame_${String(idx).padStart(4, '0')}.webp`}
          scrollDurationVh={650}
        />
      </div>

      {/* 02: Full Clinic Showcase, Before/After & Booking Section */}
      <ClinicSection />

    </main>
  );
}
