'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Activity, Heart, ShieldCheck, Sparkle, Smile, CheckCircle2, MapPin } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export interface TextOverlay {
  id: string;
  start: number; // 0.0 to 1.0
  end: number;   // 0.0 to 1.0
  stepNumber: string;
  badge: string;
  title: string;
  darjaPhrase: string;
  description: string;
  features?: string[];
}

const DETAILED_ARABIC_OVERLAYS: TextOverlay[] = [
  {
    id: 'hero',
    start: 0.02,
    end: 0.18,
    stepNumber: '01',
    badge: 'عيادة دينتيل • ممرات صالح نزار، باتنة',
    title: 'ابتسامتك تستحق كمال الفن وطمأنينة الرعاية',
    darjaPhrase: '«رجع ضحكتك وثقتك في روحك كيما تحب.. مع دينتيل راك في أمان وبلا وجع»',
    description: 'تجربة علاجية استثنائية في قلب باتنة تجمع بين الراحة الفندقية وأحدث تقنيات طب وتجميل الأسنان بدون أي خوف أو ألم.',
    features: ['استقبال راقٍ بدون انتظار', 'راحة واسترخاء تام', 'أحدث تكنولوجيا 2026']
  },
  {
    id: 'diagnostics',
    start: 0.22,
    end: 0.38,
    stepNumber: '02',
    badge: 'المسح الرقمي ثلاثي الأبعاد • 3D Scan',
    title: 'فحص مريح ودقيق بدون الطبعات المزعجة',
    darjaPhrase: '«ماكاش هذيك العجينة الصامتة لي تقلقك.. سكانير 3D في دقيقة برك يخرج سنانك بالتفصيل»',
    description: 'كاميرا مجهرية تلتقط آلاف الصور لأسنانك في ثوانٍ، لنرسم خطة علاج دقيقة ونريك النتيجة النهائية لابتسامتك قبل أن نبدأ.',
    features: ['بدون أي غثيان أو انزعاج', 'دقة بالميكرون', 'تشوف ابتسامتك الجديدة مسبقاً']
  },
  {
    id: 'prosthetics',
    start: 0.42,
    end: 0.58,
    stepNumber: '03',
    badge: 'نحت وتجميل الأسنان • Swiss Ceramics',
    title: 'خزف وسيراميك سويسري متناسق مع ملامحك',
    darjaPhrase: '«خدمة متقونة على أيدي أطباء ولاد بلادك في قلب باتنة.. ضحكة بيضاء وطبيعية 100%»',
    description: 'فينيرز وتيجان مصنوعة من أجود أنواع الزيركون والخزف السويسري، مقاومة للتصبغ والتكسر وتمنحك إشراقة طبيعية مذهلة.',
    features: ['مظهر طبيعي غير مصطنع', 'متانة فائقة تدوم لسنوات', 'مقاوم للشاي والقهوة']
  },
  {
    id: 'implants',
    start: 0.62,
    end: 0.78,
    stepNumber: '04',
    badge: 'الزراعة الرقمية الموجهة • Pain-Free Surgery',
    title: 'تعويض الأسنان المفقودة بثبات دائم مدى الحياة',
    darjaPhrase: '«تاكل وتضحك براحتك وماتزيدش تحشم بأسنانك.. زراعة خفيفة وسريعة وبلا جراحة مقلقة»',
    description: 'تخطيط رقمي مسبق للزرعات يضمن دقة متناهية وسرعة التئام فورية، لتعود لحياتك الطبيعية وتناول طعامك المفضل بثقة تامة.',
    features: ['تخدير لطيف بدون أي ألم', 'ضمان سريري طويل الأمد', 'استرجاع القدرة على الأكل فوراً']
  },
  {
    id: 'welcome',
    start: 0.82,
    end: 0.96,
    stepNumber: '05',
    badge: 'مرحباً بك في عيادتنا • ممرات صالح نزار',
    title: 'خطوتك الأولى نحو الابتسامة التي طالما حلمت بها',
    darjaPhrase: '«مرحبا بيك عندنا في ممرات صالح نزار بباتنة.. نسمعولك ونتهلاو فيك من القلب»',
    description: 'مرر للأسفل لاكتشاف نتائج الحالات الحقيقية (قبل وبعد)، طاقمنا الطبي، ومواعيد العمل وحجز الاستشارة.',
    features: ['موقع سهل الوصول وسط باتنة', 'مواعيد دقيقة', 'استشارة وتشخيص شامل']
  }
];

export interface ScrollVideoEngineProps {
  totalFrames?: number;
  framePathBuilder?: (index: number) => string;
  scrollDurationVh?: number;
  initialBurstCount?: number;
  batchChunkSize?: number;
  overlays?: TextOverlay[];
  onComplete?: () => void;
}

export default function ScrollVideoEngine({
  totalFrames = 593,
  framePathBuilder = (idx) => `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/frames_webp/frame_${String(idx).padStart(4, '0')}.webp`,
  scrollDurationVh = 650,
  initialBurstCount = 8,
  batchChunkSize = 4,
  overlays = DETAILED_ARABIC_OVERLAYS,
  onComplete
}: ScrollVideoEngineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // State
  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [isInitialReady, setIsInitialReady] = useState<boolean>(false);
  const [currentProgress, setCurrentProgress] = useState<number>(0);
  const [displayFrame, setDisplayFrame] = useState<number>(1);

  // In-memory frame cache
  const imageCache = useRef<Map<number, HTMLImageElement>>(new Map());
  const loadingQueue = useRef<Set<number>>(new Set());
  
  // Frame interpolation targets
  const currentFrameRef = useRef<number>(1);
  const targetFrameRef = useRef<number>(1);
  const rafIdRef = useRef<number | null>(null);
  const lastDrawnImageRef = useRef<HTMLImageElement | null>(null);

  // Canvas drawing logic
  const drawFrame = useCallback((img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
    const clientW = canvas.clientWidth || window.innerWidth;
    const clientH = canvas.clientHeight || window.innerHeight;

    if (canvas.width !== Math.floor(clientW * dpr) || canvas.height !== Math.floor(clientH * dpr)) {
      canvas.width = Math.floor(clientW * dpr);
      canvas.height = Math.floor(clientH * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    const imgW = img.naturalWidth || 1920;
    const imgH = img.naturalHeight || 1080;
    const imgRatio = imgW / imgH;
    const canvasRatio = clientW / clientH;

    let renderW = clientW;
    let renderH = clientH;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      renderW = clientW;
      renderH = clientW / imgRatio;
      offsetY = (clientH - renderH) / 2;
    } else {
      renderH = clientH;
      renderW = clientH * imgRatio;
      offsetX = (clientW - renderW) / 2;
    }

    ctx.fillStyle = '#05070a';
    ctx.fillRect(0, 0, clientW, clientH);
    ctx.drawImage(img, offsetX, offsetY, renderW, renderH);
    ctx.restore();

    lastDrawnImageRef.current = img;
  }, []);

  // Single Frame Loader (handles errors gracefully without unhandled rejections)
  const loadSingleFrame = useCallback((index: number): Promise<HTMLImageElement | null> => {
    if (index < 1 || index > totalFrames) return Promise.resolve(null);
    if (imageCache.current.has(index)) {
      return Promise.resolve(imageCache.current.get(index)!);
    }
    if (loadingQueue.current.has(index)) {
      return Promise.resolve(null);
    }

    loadingQueue.current.add(index);
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = framePathBuilder(index);
      img.onload = () => {
        imageCache.current.set(index, img);
        loadingQueue.current.delete(index);
        setLoadedCount(prev => prev + 1);
        if (!lastDrawnImageRef.current) {
          drawFrame(img);
          setIsInitialReady(true);
        }
        resolve(img);
      };
      img.onerror = () => {
        loadingQueue.current.delete(index);
        resolve(null);
      };
    });
  }, [totalFrames, framePathBuilder, drawFrame]);

  // Proximity Loader (capped to avoid bursting GitHub Pages rate limits)
  const loadProximityFrames = useCallback((centerFrame: number, radius = 6) => {
    if (loadingQueue.current.size >= 8) return;
    const start = Math.max(1, centerFrame - radius);
    const end = Math.min(totalFrames, centerFrame + radius);
    let started = 0;
    for (let i = start; i <= end && started < 4; i++) {
      if (!imageCache.current.has(i) && !loadingQueue.current.has(i)) {
        loadSingleFrame(i);
        started++;
      }
    }
  }, [totalFrames, loadSingleFrame]);

  // Progressive background preloader (gentle batching to avoid HTTP 429 on GitHub Pages)
  useEffect(() => {
    let isCancelled = false;

    const preloadRemaining = async () => {
      const firstImg = await loadSingleFrame(1);
      if (!isCancelled && firstImg) {
        drawFrame(firstImg);
        setIsInitialReady(true);
      }

      const burstLimit = Math.min(initialBurstCount, totalFrames);
      const initialBatch: Promise<HTMLImageElement | null>[] = [];
      for (let i = 2; i <= burstLimit; i++) {
        initialBatch.push(loadSingleFrame(i));
      }
      await Promise.allSettled(initialBatch);

      let currentIdx = burstLimit + 1;
      while (currentIdx <= totalFrames && !isCancelled) {
        const nextTarget = Math.min(totalFrames, currentIdx + batchChunkSize - 1);
        const batch: Promise<HTMLImageElement | null>[] = [];
        for (let i = currentIdx; i <= nextTarget; i++) {
          batch.push(loadSingleFrame(i));
        }
        await Promise.allSettled(batch);
        currentIdx = nextTarget + 1;
        await new Promise(r => setTimeout(r, 120));
      }
    };

    preloadRemaining();

    return () => {
      isCancelled = true;
    };
  }, [totalFrames, initialBurstCount, batchChunkSize, loadSingleFrame, drawFrame]);

  // Find closest available image
  const getClosestAvailableImage = useCallback((targetIndex: number): HTMLImageElement | null => {
    const rounded = Math.round(targetIndex);
    if (imageCache.current.has(rounded)) {
      return imageCache.current.get(rounded)!;
    }
    for (let r = 1; r <= 50; r++) {
      if (imageCache.current.has(rounded - r)) return imageCache.current.get(rounded - r)!;
      if (imageCache.current.has(rounded + r)) return imageCache.current.get(rounded + r)!;
    }
    return lastDrawnImageRef.current;
  }, []);

  // Smooth rAF render loop
  useEffect(() => {
    let active = true;

    const loop = () => {
      if (!active) return;

      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.01) {
        currentFrameRef.current += diff * 0.25;
      } else {
        currentFrameRef.current = targetFrameRef.current;
      }

      setDisplayFrame(Math.round(currentFrameRef.current));

      const imgToDraw = getClosestAvailableImage(currentFrameRef.current);
      if (imgToDraw) {
        drawFrame(imgToDraw);
      }

      rafIdRef.current = requestAnimationFrame(loop);
    };

    rafIdRef.current = requestAnimationFrame(loop);

    return () => {
      active = false;
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [drawFrame, getClosestAvailableImage]);

  // GSAP ScrollTrigger Integration with Pinning
  useEffect(() => {
    if (!containerRef.current || !stickyRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      pin: stickyRef.current,
      pinSpacing: false,
      anticipatePin: 1,
      scrub: 0.1,
      onUpdate: (self) => {
        const progress = self.progress;
        setCurrentProgress(progress);
        
        const target = 1 + progress * (totalFrames - 1);
        targetFrameRef.current = target;

        loadProximityFrames(Math.round(target), 6);

        if (progress >= 0.99 && onComplete) {
          onComplete();
        }
      }
    });

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      clearTimeout(refreshTimer);
      trigger.kill();
    };
  }, [totalFrames, loadProximityFrames, onComplete]);

  // Window resize handler
  useEffect(() => {
    const handleResize = () => {
      const img = getClosestAvailableImage(currentFrameRef.current);
      if (img) drawFrame(img);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawFrame, getClosestAvailableImage]);

  // Cinematic Apple-grade Text Transition Engine
  // Computes precise continuous mathematical curves with entry (from bottom) and exit (to top)
  const getCinematicOverlayStyle = (overlay: TextOverlay): React.CSSProperties => {
    const { start, end } = overlay;
    const duration = end - start;
    const fadeRatio = 0.28; // 28% of window for smooth fade in, 28% for fade out, 44% steady reading plateau
    const fadeLength = duration * fadeRatio;

    // Completely out of range
    if (currentProgress < start - 0.01 || currentProgress > end + 0.01) {
      return {
        opacity: 0,
        transform: 'translate3d(0, 40px, 0) scale(0.96)',
        filter: 'blur(10px)',
        pointerEvents: 'none',
        visibility: 'hidden',
      };
    }

    let opacity = 0;
    let translateY = 0;
    let scale = 1;
    let blur = 0;

    if (currentProgress < start + fadeLength) {
      // Entry phase: Rising up from bottom (translateY: +35px -> 0px), fading in (0 -> 1), blur (8px -> 0px)
      const t = Math.max(0, Math.min(1, (currentProgress - start) / fadeLength));
      // Ease out cubic
      const easeT = 1 - Math.pow(1 - t, 3);
      opacity = easeT;
      translateY = (1 - easeT) * 35; // moves from +35px up to 0px
      scale = 0.96 + easeT * 0.04;  // scales from 0.96 to 1.0
      blur = (1 - easeT) * 8;       // blurs out
    } else if (currentProgress > end - fadeLength) {
      // Exit phase: Floating up and away (translateY: 0px -> -35px), fading out (1 -> 0), blur (0px -> 8px)
      const t = Math.max(0, Math.min(1, (end - currentProgress) / fadeLength));
      // Ease in cubic
      const easeT = Math.pow(t, 2.5);
      opacity = easeT;
      translateY = (1 - easeT) * -35; // moves from 0px up to -35px
      scale = 1.0 + (1 - easeT) * 0.04; // subtle expand 1.0 -> 1.04
      blur = (1 - easeT) * 8;
    } else {
      // Plateau phase: 100% crisp, centered, and still
      opacity = 1;
      translateY = 0;
      scale = 1;
      blur = 0;
    }

    return {
      opacity: Math.max(0, Math.min(1, opacity)),
      transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
      filter: blur > 0.1 ? `blur(${blur.toFixed(1)}px)` : 'none',
      visibility: opacity > 0.01 ? 'visible' : 'hidden',
      pointerEvents: opacity > 0.5 ? 'auto' : 'none',
      willChange: 'transform, opacity, filter',
    };
  };

  return (
    <div
      ref={containerRef}
      style={{ height: `${scrollDurationVh}vh` }}
      className="relative w-full bg-[#05070a] select-none"
    >
      {/* Sticky Viewport Canvas Container */}
      <div
        ref={stickyRef}
        className="sticky top-0 left-0 w-full h-[100dvh] min-h-[100svh] overflow-hidden flex items-center justify-center bg-[#05070a]"
      >
        {/* HTML5 High-Performance Canvas */}
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover block"
          style={{ imageRendering: 'auto' }}
        />

        {/* Cinematic Vignette Overlay */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#05070a] via-transparent to-[#05070a]/75 opacity-90" />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#05070a]/70 via-transparent to-[#05070a]/70 opacity-75" />

        {/* Minimal Luxury Frame Counter HUD (positioned below fixed header to avoid overlap on mobile) */}
        <div className="absolute top-[72px] sm:top-20 left-4 sm:left-6 flex items-center z-30 pointer-events-none">
          <div className="flex items-center gap-2 sm:gap-2.5 bg-slate-900/80 backdrop-blur-xl border border-white/10 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full shadow-lg">
            <Activity className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyan-400 animate-pulse" />
            <span className="text-[10px] sm:text-[11px] font-mono text-slate-300">
              {String(displayFrame).padStart(3, '0')} / {totalFrames}
            </span>
          </div>
        </div>

        {/* Mid-Video Interactive Floating Narrative Cards with Smooth Fluid Transitions */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 px-4 sm:px-8 md:px-12 pt-14 pb-16 sm:py-0 text-center">
          {overlays.map((overlay) => {
            const style = getCinematicOverlayStyle(overlay);

            return (
              <div
                key={overlay.id}
                style={style}
                className="absolute max-w-3xl w-full flex flex-col items-center justify-center px-3 sm:px-4"
              >
                {/* Phase Badge */}
                <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-semibold tracking-wide glass-badge mb-2.5 sm:mb-3 text-cyan-400 max-w-full">
                  <span className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 rounded-full bg-cyan-500/20 flex items-center justify-center text-[9px] sm:text-[10px] font-mono font-bold text-cyan-300">
                    {overlay.stepNumber}
                  </span>
                  <span className="truncate">{overlay.badge}</span>
                </div>

                {/* Main Heading */}
                <h1 className="text-xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-normal leading-snug mb-2.5 sm:mb-3 drop-shadow-xl font-['Alexandria']">
                  {overlay.title}
                </h1>

                {/* Emotional Algerian Darja Highlight */}
                <div className="bg-cyan-950/55 border border-cyan-500/40 backdrop-blur-md px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-xl sm:rounded-2xl mb-3 sm:mb-4 max-w-xl shadow-2xl">
                  <p className="text-cyan-300 text-xs sm:text-base md:text-lg font-semibold leading-relaxed drop-shadow">
                    {overlay.darjaPhrase}
                  </p>
                </div>

                {/* Description */}
                <p className="text-slate-200 text-[11px] sm:text-sm md:text-base font-normal leading-relaxed max-w-2xl drop-shadow text-balance mb-3 sm:mb-4">
                  {overlay.description}
                </p>

                {/* Feature Pills */}
                {overlay.features && (
                  <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 mt-0.5 sm:mt-1">
                    {overlay.features.map((feat, fIdx) => (
                      <span
                        key={fIdx}
                        className="inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs text-slate-100 bg-slate-900/80 border border-cyan-500/20 px-2.5 sm:px-3.5 py-1 rounded-full backdrop-blur-md shadow-sm"
                      >
                        <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 text-cyan-400" />
                        {feat}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Interactive Scroll Guide */}
        <div className="absolute bottom-5 sm:bottom-8 left-0 right-0 px-4 flex flex-col items-center gap-1.5 sm:gap-2 pointer-events-none z-30 opacity-85 text-center">
          <span className="text-[11px] sm:text-xs font-medium tracking-wide text-slate-300 sm:text-slate-400">
            {currentProgress < 0.92 ? 'مرّر للأسفل لمشاهدة تفاصيل الحالات في باتنة' : 'الانتقال إلى صور قبل وبعد والعيادة'}
          </span>
          <div className="w-5 h-8 border-2 border-slate-500/60 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-2 bg-cyan-400 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </div>
  );
}
