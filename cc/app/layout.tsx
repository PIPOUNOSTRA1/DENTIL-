import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "قناع شد الوجه المضاد للتجاعيد | الحل الطبيعي لوجه مشدود",
  description: "قناع شد الوجه الذكي — البسيه وأنتِ نايمة واصحي بوجه مشدود ومحدد. حل غير جراحي لشد الذقن وتحديد خط الفك. توصيل لجميع محافظات عُمان — الدفع عند الاستلام.",
  keywords: "قناع شد الوجه, مضاد للتجاعيد, شد الذقن, V-Line, عُمان, تحديد الفك",
  openGraph: {
    title: "قناع شد الوجه المضاد للتجاعيد",
    description: "الحل الطبيعي لوجه مشدود ومحدد — بدون عمليات. توصيل لكل عُمان والدفع عند الاستلام.",
    type: "website",
    locale: "ar_OM",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <head>
        {/* Meta Pixel - Replace YOUR_PIXEL_ID with actual ID */}
        {/* 
        <script dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', 'YOUR_PIXEL_ID');
            fbq('track', 'PageView');
          `
        }} />
        */}

        {/* TikTok Pixel - Replace YOUR_TIKTOK_PIXEL_ID with actual ID */}
        {/*
        <script dangerouslySetInnerHTML={{
          __html: `
            !function (w, d, t) {
              w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];
              ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];
              ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};
              for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);
              ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};
              ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";
              ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=i;ttq._t=ttq._t||{};ttq._t[e]=+new Date;
              ttq._o=ttq._o||{};ttq._o[e]=n||{};var o=document.createElement("script");
              o.type="text/javascript";o.async=!0;o.src=i+"?sdkid="+e+"&lib="+t;
              var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
              ttq.load('YOUR_TIKTOK_PIXEL_ID');
              ttq.page();
            }(window, document, 'ttq');
          `
        }} />
        */}
      </head>
      <body className={`${cairo.className} min-h-screen antialiased text-foreground bg-background`}>
        {children}
      </body>
    </html>
  );
}
