'use client';

import { MessageCircle } from 'lucide-react';
import { trackContact } from '@/lib/tracking';

interface WhatsAppButtonProps {
  phoneNumber?: string;
  defaultMessage?: string;
}

export default function WhatsAppButton({
  phoneNumber = '96890000000', // [PHONE NUMBER TO VERIFY / CUSTOMIZE]
  defaultMessage = 'مرحباً، أود الاستفسار بخصوص قناع شد الوجه المضاد للتجاعيد وعروض التوصيل في سلطنة عُمان.',
}: WhatsAppButtonProps) {
  const handleWhatsAppClick = () => {
    trackContact('whatsapp');
    const encodedMsg = encodeURIComponent(defaultMessage);
    const url = `https://wa.me/${phoneNumber}?text=${encodedMsg}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-20 md:bottom-6 left-4 z-40 group">
      <button
        onClick={handleWhatsAppClick}
        aria-label="تواصل معنا عبر واتساب"
        className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white p-3.5 md:px-5 md:py-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95"
      >
        <MessageCircle className="w-6 h-6 fill-white text-[#25D366]" />
        <span className="hidden md:inline font-bold text-sm">
          استفسار عبر واتساب
        </span>
      </button>

      {/* Mobile Tooltip */}
      <span className="md:hidden absolute -top-8 left-0 bg-gray-900 text-white text-[11px] py-1 px-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-md">
        تحدثي معنا مباشرة
      </span>
    </div>
  );
}
