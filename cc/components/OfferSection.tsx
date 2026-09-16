'use client';

import { useState } from 'react';
import { ShoppingBag, Check, Package, Truck, ShieldCheck, Flame } from 'lucide-react';

interface OfferCard {
  id: string;
  name: string;
  quantity: number;
  price: string;
  oldPrice: string;
  perUnit: string;
  savings: string;
  badge?: string;
  isBestSeller?: boolean;
}

export default function OfferSection() {
  const [selectedOffer, setSelectedOffer] = useState('bundle-3');

  const scrollToForm = (qty: number) => {
    // Sync with form quantity
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('select-offer-qty', { detail: { quantity: qty } }));
    }
    const qtySelect = document.querySelector('select[name="quantity"]') as HTMLSelectElement;
    if (qtySelect) {
      qtySelect.value = String(qty);
      qtySelect.dispatchEvent(new Event('change', { bubbles: true }));
    }
    const form = document.getElementById('order-form');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const offers: OfferCard[] = [
    {
      id: 'single',
      name: 'قناع واحد (تجربة شخصية)',
      quantity: 1,
      price: '6.000',
      oldPrice: '12.000',
      perUnit: '6.000 ر.ع للقطعة',
      savings: 'وفرتِ 6.000 ر.ع (خصم 50%)',
    },
    {
      id: 'bundle-2',
      name: 'باقة قطعتين (لكِ ولصديقتكِ)',
      quantity: 2,
      price: '10.000',
      oldPrice: '24.000',
      perUnit: '5.000 ر.ع للقطعة فقط',
      savings: 'وفرتِ 14.000 ر.ع (الأوفر للثنائي)',
      badge: 'الأوفر للثنائي ✨',
    },
    {
      id: 'bundle-3',
      name: 'الباقة الثلاثية الشاملة',
      quantity: 3,
      price: '13.500',
      oldPrice: '36.000',
      perUnit: '4.500 ر.ع للقطعة فقط',
      savings: 'وفرتِ 22.500 ر.ع + شحن مجاني',
      badge: 'الأكثر طلباً في عُمان ⭐',
      isBestSeller: true,
    },
  ];

  return (
    <section className="section-padding bg-[#F8FAF9] border-t border-gray-200" id="offers">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with ethical promo badge - Behance Style */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 text-rose-700 text-xs sm:text-sm font-extrabold mb-3 border border-rose-200">
            <Flame className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse shrink-0" />
            <span>عرض الحملة الترويجية الحالية — التوصيل لكافة المحافظات</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#092119] mb-4 leading-tight">
            اختاري باقتك المفضلة{' '}
            <span className="inline-block bg-gradient-to-l from-emerald-600 to-teal-600 text-white px-3.5 py-1 rounded-xl shadow-sm">
              ووفّري أكثر
            </span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            جميع الباقات تشمل الدفع عند الاستلام بعد معاينة المنتج وحق الاستبدال.
          </p>
        </div>

        {/* 3 Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12 items-stretch">
          {offers.map((offer) => {
            const isSelected = selectedOffer === offer.id;
            return (
              <div
                key={offer.id}
                onClick={() => {
                  setSelectedOffer(offer.id);
                  scrollToForm(offer.quantity);
                }}
                className={`relative cursor-pointer rounded-3xl pt-8 pb-6 px-6 sm:px-7 border-2 transition-all duration-300 flex flex-col justify-between text-right bg-white ${
                  isSelected
                    ? 'border-emerald-600 shadow-2xl scale-[1.02] ring-4 ring-emerald-600/15'
                    : 'border-gray-200 hover:border-emerald-400 hover:shadow-lg'
                } ${offer.isBestSeller ? 'md:-translate-y-2' : ''}`}
              >
                {/* Top Badge */}
                {offer.badge && (
                  <div
                    className={`absolute -top-3.5 right-6 px-4 py-1 rounded-full text-xs font-black shadow-md ${
                      offer.isBestSeller
                        ? 'bg-gradient-to-r from-emerald-800 to-emerald-600 text-white'
                        : 'bg-[#092119] text-white'
                    }`}
                  >
                    {offer.badge}
                  </div>
                )}

                <div>
                  {/* Radio Indicator & Name */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all shrink-0 ${
                        isSelected ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-gray-300'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-[#092119] leading-snug">{offer.name}</h3>
                  </div>

                  {/* Pricing Box */}
                  <div className="mb-4 pb-4 border-b border-gray-100">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-black text-[#092119]">{offer.price}</span>
                      <span className="text-sm font-bold text-emerald-700">ر.ع</span>
                      <span className="text-xs text-gray-400 line-through mr-1">{offer.oldPrice} ر.ع</span>
                    </div>
                    <div className="text-xs font-bold text-emerald-800 mt-2 bg-emerald-50 inline-block px-2.5 py-1 rounded-lg border border-emerald-100">
                      {offer.savings}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-2.5 text-xs sm:text-sm text-gray-600 mb-6">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{offer.quantity} × قناع شد الوجه V-Line الأصلي</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>توصيل سريع لجميع مناطق عُمان</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>الدفع نقداً عند الاستلام</span>
                    </div>
                  </div>
                </div>

                {/* Package Button */}
                <button
                  type="button"
                  className={`w-full py-3 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-md'
                      : 'bg-gray-50 hover:bg-emerald-50 text-gray-800 border border-gray-200'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isSelected ? 'تم اختيار هذه الباقة ✓' : 'اختيار هذه الباقة'}</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Global Action CTA Button */}
        <div className="text-center pt-2">
          <button
            onClick={() => scrollToForm(3)}
            className="w-full sm:w-auto btn-primary animate-pulse-glow"
          >
            <ShoppingBag className="w-5 h-5 shrink-0" />
            <span>اطلبي الآن وادفعي عند الاستلام 🇴🇲</span>
          </button>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-4 text-xs text-gray-500">
            <span>🔒 تسوق آمن 100%</span>
            <span>•</span>
            <span>📦 معاينة الطرد قبل الدفع</span>
            <span>•</span>
            <span>⚡ شحن سريع لجميع الولايات</span>
          </div>
        </div>

      </div>
    </section>
  );
}
