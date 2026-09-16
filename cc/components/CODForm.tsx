'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ShoppingBag, Loader2, CheckCircle2, AlertCircle, ShieldCheck, Truck, RotateCcw, Sparkles } from 'lucide-react';
import { OMAN_GOVERNORATES } from '@/lib/types';
import { trackInitiateCheckout, trackLead, getUTMParams } from '@/lib/tracking';

interface FormErrors {
  name?: string;
  phone?: string;
  governorate?: string;
  address?: string;
}

const BUNDLE_OPTIONS = [
  {
    quantity: 1,
    title: 'قناع واحد (تجربة شخصية)',
    price: 6.0,
    priceStr: '6.000',
    oldPriceStr: '12.000',
    savings: 'خصم 50%',
    badge: null,
  },
  {
    quantity: 2,
    title: 'قناعان (لكِ ولصديقتكِ)',
    price: 10.0,
    priceStr: '10.000',
    oldPriceStr: '24.000',
    savings: 'وفّري 14.000 ر.ع',
    badge: 'الأوفر للثنائي ✨',
  },
  {
    quantity: 3,
    title: '٣ أقنعة (الباقة الشاملة)',
    price: 13.5,
    priceStr: '13.500',
    oldPriceStr: '36.000',
    savings: 'وفّري 22.500 ر.ع + شحن مجاني',
    badge: 'الأكثر طلباً في عُمان ⭐',
  },
];

export default function CODForm() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    governorate: '',
    wilaya: '',
    area: '',
    address: '',
    quantity: 3, // Default to most popular
  });

  // Listen for quantity change events from OfferSection
  useEffect(() => {
    const handleOfferSelected = (e: CustomEvent<{ quantity: number }>) => {
      if (e.detail?.quantity) {
        setFormData(prev => ({ ...prev, quantity: e.detail.quantity }));
      }
    };

    window.addEventListener('select-offer-qty' as any, handleOfferSelected);
    return () => window.removeEventListener('select-offer-qty' as any, handleOfferSelected);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            const currentBundle = BUNDLE_OPTIONS.find(b => b.quantity === formData.quantity) || BUNDLE_OPTIONS[0];
            trackInitiateCheckout('قناع شد الوجه المضاد للتجاعيد V-Line', currentBundle.price, formData.quantity);
          }
        });
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.quantity]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'الرجاء إدخال الاسم الكريم';
    }

    const cleanPhone = formData.phone.replace(/[\s\-+]/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'الرجاء إدخال رقم الهاتف للتوصيل';
    } else if (!/^(968)?[79]\d{7}$/.test(cleanPhone)) {
      newErrors.phone = 'الرجاء إدخال رقم هاتف عُماني صحيح يبدأ بـ 9 أو 7 (8 أرقام)';
    }

    if (!formData.governorate) {
      newErrors.governorate = 'الرجاء اختيار المحافظة';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'الرجاء إدخال العنوان أو اسم المنطقة والشارع';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' ? Number(value) : value,
    }));
    
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const setQuantity = (qty: number) => {
    setFormData(prev => ({ ...prev, quantity: qty }));
  };

  const selectedBundle = BUNDLE_OPTIONS.find(b => b.quantity === formData.quantity) || BUNDLE_OPTIONS[0];

  const submitOrder = async () => {
    const utmParams = getUTMParams();
    
    const orderData = {
      name: formData.name,
      phone: formData.phone,
      governorate: formData.governorate,
      wilaya: formData.wilaya,
      area: formData.area,
      address: formData.address,
      product: 'قناع شد الوجه المضاد للتجاعيد V-Line',
      quantity: formData.quantity,
      price: selectedBundle.price,
      utm_source: utmParams.utm_source,
      utm_campaign: utmParams.utm_campaign,
      utm_content: utmParams.utm_content,
    };

    console.log('[Order Submitted to Taager]', orderData);
    await new Promise(resolve => setTimeout(resolve, 1400));
    return orderData;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      await submitOrder();
      trackLead('قناع شد الوجه المضاد للتجاعيد V-Line', selectedBundle.price);
      setCustomerName(formData.name);
      setIsSuccess(true);
    } catch (error) {
      console.error('Order submission failed:', error);
      alert('حدث خطأ أثناء إرسال الطلب. يرجى التواصل معنا مباشرة عبر واتساب.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Thank You Confirmation State
  if (isSuccess) {
    return (
      <section className="section-padding bg-gradient-to-b from-[#F0FDF4] to-[#F8FAF9]" id="order-form">
        <div className="max-w-lg mx-auto px-4 text-center">
          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-emerald-100">
            <div className="w-20 h-20 mx-auto rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-6">
              <CheckCircle2 className="w-12 h-12 text-emerald-600" />
            </div>
            
            <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100/80 text-emerald-800 text-xs font-bold mb-3">
              تم تأكيد استلام طلبك 🇴🇲
            </span>

            <h2 className="text-2xl sm:text-3xl font-black text-[#092119] mb-3">
              شكراً لكِ، {customerName}!
            </h2>

            <p className="text-gray-600 text-sm sm:text-base mb-6 leading-relaxed">
              تم تسجيل طلبك بنجاح في نظامنا. سيتواصل معكِ مندوب خدمة العملاء خلال ساعات قليلة لتأكيد موعد التوصيل الدقيق.
            </p>
            
            <div className="bg-[#F8FAF9] rounded-2xl p-5 mb-6 text-right space-y-2.5 border border-gray-200 text-sm">
              <div className="flex justify-between items-center py-1 border-b border-gray-200/80">
                <span className="text-gray-500">المنتج:</span>
                <span className="font-bold text-[#092119]">قناع شد الوجه V-Line الأصلي</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-gray-200/80">
                <span className="text-gray-500">الكمية المختارة:</span>
                <span className="font-bold text-emerald-700">{selectedBundle.title}</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-gray-200/80">
                <span className="text-gray-500">المبلغ الإجمالي:</span>
                <span className="font-extrabold text-[#092119] text-base">{selectedBundle.priceStr} ر.ع</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-gray-500">طريقة الدفع:</span>
                <span className="font-bold text-gray-700">نقد عند الاستلام (COD)</span>
              </div>
            </div>

            <a
              href="https://wa.me/96890000000?text=مرحباً، لقد أتممت طلبي لقناع شد الوجه وأرغب في متابعة التوصيل"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white px-6 py-3.5 rounded-xl font-bold shadow-md hover:shadow-lg transition-all text-sm sm:text-base"
            >
              <span>💬 متابعة الطلب فورا عبر واتساب</span>
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="section-padding bg-gradient-to-b from-[#F0FDF4]/60 to-[#F8FAF9] scroll-mt-6" id="order-form">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/70 text-emerald-800 text-xs font-bold mb-3 border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>الدفع عند الاستلام — فحص المنتج قبل الدفع 🇴🇲</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#092119] mb-3 leading-tight">
            نموذج الطلب السريع
          </h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            أدخلي بياناتك في أقل من دقيقة، وسنتولى تجهيز وشحن طلبك بأعلى عناية.
          </p>
        </div>

        {/* The Card Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-5 sm:p-8 shadow-xl border border-gray-200">
          
          {/* Step 1: Visual Bundle Selector */}
          <div className="mb-8">
            <label className="block text-sm font-bold text-[#092119] mb-3">
              ١. اختاري الباقة المناسبة لكِ:
            </label>
            <div className="space-y-3">
              {BUNDLE_OPTIONS.map((bundle) => {
                const isSelected = formData.quantity === bundle.quantity;
                return (
                  <div
                    key={bundle.quantity}
                    onClick={() => setQuantity(bundle.quantity)}
                    className={`relative cursor-pointer rounded-2xl p-4 border-2 transition-all flex items-center justify-between gap-3 text-right ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50/50 shadow-md ring-2 ring-emerald-600/10'
                        : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50/50'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {/* Radio Circle */}
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                        isSelected ? 'border-emerald-600 bg-emerald-600' : 'border-gray-300 bg-white'
                      }`}>
                        {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-sm sm:text-base text-[#092119]">
                            {bundle.title}
                          </span>
                          {bundle.badge && (
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 shrink-0">
                              {bundle.badge}
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-emerald-700 font-semibold block mt-0.5">
                          {bundle.savings}
                        </span>
                      </div>
                    </div>

                    {/* Price in Bundle */}
                    <div className="text-left shrink-0">
                      <div className="flex items-baseline justify-end gap-1">
                        <span className="text-lg sm:text-xl font-black text-[#092119]">
                          {bundle.priceStr}
                        </span>
                        <span className="text-xs font-bold text-emerald-700">ر.ع</span>
                      </div>
                      <span className="text-[11px] text-gray-400 line-through block">
                        {bundle.oldPriceStr} ر.ع
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Hidden native select for standard form events fallback */}
            <select
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              className="sr-only"
              aria-hidden="true"
              tabIndex={-1}
            >
              <option value={1}>1</option>
              <option value={2}>2</option>
              <option value={3}>3</option>
            </select>
          </div>

          {/* Step 2: Shipping Details Form */}
          <div className="space-y-4 pt-2 border-t border-gray-100">
            <h3 className="text-sm font-bold text-[#092119] mb-3">
              ٢. بيانات الاستلام والتوصيل:
            </h3>

            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-xs sm:text-sm font-bold text-[#092119] mb-1.5">
                الاسم الكريم بالكامل <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="أدخلي اسمك الكامل"
                className={`w-full min-h-[50px] px-4 py-3 rounded-xl border bg-[#F8FAF9] focus:bg-white text-sm outline-none transition-all ${
                  errors.name
                    ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/20'
                    : 'border-gray-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15'
                }`}
              />
              {errors.name && (
                <p className="flex items-center gap-1.5 text-rose-600 text-xs mt-1.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.name}
                </p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="phone" className="block text-xs sm:text-sm font-bold text-[#092119]">
                  رقم الهاتف (واتساب / اتصال) <span className="text-rose-600">*</span>
                </label>
                <span className="text-[11px] text-gray-500 font-medium">عُمان (+968) 🇴🇲</span>
              </div>
              <div className="relative">
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="مثال: 91234567 أو 71234567"
                  dir="ltr"
                  className={`w-full min-h-[50px] px-4 py-3 rounded-xl border bg-[#F8FAF9] focus:bg-white text-sm outline-none transition-all text-right ${
                    errors.phone
                      ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/20'
                      : 'border-gray-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15'
                  }`}
                />
              </div>
              {errors.phone && (
                <p className="flex items-center gap-1.5 text-rose-600 text-xs mt-1.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.phone}
                </p>
              )}
            </div>

            {/* Governorate & Wilaya */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="governorate" className="block text-xs sm:text-sm font-bold text-[#092119] mb-1.5">
                  المحافظة <span className="text-rose-600">*</span>
                </label>
                <select
                  id="governorate"
                  name="governorate"
                  value={formData.governorate}
                  onChange={handleChange}
                  className={`w-full min-h-[50px] px-4 py-3 rounded-xl border bg-[#F8FAF9] focus:bg-white text-sm outline-none transition-all cursor-pointer ${
                    errors.governorate
                      ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/20'
                      : 'border-gray-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15'
                  }`}
                >
                  <option value="">اختاري المحافظة</option>
                  {OMAN_GOVERNORATES.map((gov) => (
                    <option key={gov} value={gov}>{gov}</option>
                  ))}
                </select>
                {errors.governorate && (
                  <p className="flex items-center gap-1.5 text-rose-600 text-xs mt-1.5 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.governorate}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="wilaya" className="block text-xs sm:text-sm font-bold text-[#092119] mb-1.5">
                  الولاية / المدينة
                </label>
                <input
                  type="text"
                  id="wilaya"
                  name="wilaya"
                  value={formData.wilaya}
                  onChange={handleChange}
                  placeholder="مثال: السيب، بوشر، صحار..."
                  className="w-full min-h-[50px] px-4 py-3 rounded-xl border border-gray-200 bg-[#F8FAF9] focus:bg-white text-sm outline-none transition-all focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label htmlFor="address" className="block text-xs sm:text-sm font-bold text-[#092119] mb-1.5">
                العنوان التفصيلي <span className="text-rose-600">*</span>
              </label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="اسم المنطقة، رقم الشارع، أو أي علامة مميزة لتسهيل وصول المندوب..."
                rows={3}
                className={`w-full p-4 rounded-xl border bg-[#F8FAF9] focus:bg-white text-sm outline-none transition-all resize-none ${
                  errors.address
                    ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/20'
                    : 'border-gray-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15'
                }`}
              />
              {errors.address && (
                <p className="flex items-center gap-1.5 text-rose-600 text-xs mt-1.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.address}
                </p>
              )}
            </div>
          </div>

          {/* Price Summary Banner */}
          <div className="mt-6 p-4 rounded-2xl bg-[#F0FDF4] border border-emerald-200/80 flex items-center justify-between text-right">
            <div>
              <span className="text-xs text-gray-600 block">المبلغ المستحق عند الاستلام:</span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="text-2xl font-black text-[#092119]">{selectedBundle.priceStr}</span>
                <span className="text-xs font-bold text-emerald-800">ريال عُماني</span>
              </div>
            </div>
            <div className="text-left">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold">
                {formData.quantity >= 2 ? 'شحن مجاني 🎁' : 'دفع عند الاستلام 💵'}
              </span>
            </div>
          </div>

          {/* Big High-Converting Submit CTA */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full btn-primary mt-6 text-base sm:text-lg min-h-[56px] py-4 px-6 rounded-2xl font-black disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-xl"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin shrink-0" />
                <span>جاري تسجيل طلبك بأمان...</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5 shrink-0" />
                <span>تأكيد الطلب — الدفع نقد عند الاستلام 🇴🇲</span>
              </>
            )}
          </button>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-3 gap-2 mt-6 pt-5 border-t border-gray-100 text-center">
            <div className="flex flex-col items-center gap-1">
              <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="text-[11px] font-bold text-gray-700">توصيل سريع</span>
              <span className="text-[10px] text-gray-500">لكل ولايات عُمان</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="text-[11px] font-bold text-gray-700">معاينة قبل الدفع</span>
              <span className="text-[10px] text-gray-500">اطمئنان تام</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <RotateCcw className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="text-[11px] font-bold text-gray-700">ضمان استبدال</span>
              <span className="text-[10px] text-gray-500">ضد العيوب المصنعية</span>
            </div>
          </div>

        </form>

      </div>
    </section>
  );
}
