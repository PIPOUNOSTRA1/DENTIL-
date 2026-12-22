import './globals.css';
import type { Metadata, Viewport } from 'next';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#05070a',
};

export const metadata: Metadata = {
  title: 'عيادة دينتيل لطب وجراحة وتجميل الأسنان | باتنة',
  description: 'عيادة دينتيل في باتنة - تجربة علاجية فاخرة وخالية من الألم. زراعة الأسنان الموجهة، ابتسامة هوليوود الطبيعية، وأحدث تقنيات طب الأسنان الحديث.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className="dark scroll-smooth">
      <body className="bg-[#05070a] text-[#f0f4f8] selection:bg-cyan-500 selection:text-black antialiased font-['Alexandria',sans-serif]">
        {children}
      </body>
    </html>
  );
}
