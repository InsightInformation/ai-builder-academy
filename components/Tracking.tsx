import Script from "next/script";

// Ad tracking. Loads nothing unless the IDs are set in Vercel:
// NEXT_PUBLIC_META_PIXEL_ID (Meta Pixel) and NEXT_PUBLIC_GOOGLE_ADS_ID (AW-XXXXXXXXX).
const PIXEL = (process.env.NEXT_PUBLIC_META_PIXEL_ID || "").replace(/\D/g, "");
const GADS = (process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-18633734244").replace(/[^A-Z0-9-]/gi, "");

export default function Tracking() {
  return (
    <>
      {PIXEL && (
        <Script id="meta-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL}');fbq('track','PageView');`}</Script>
      )}
      {GADS && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GADS}`} strategy="afterInteractive" />
          <Script id="gads" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GADS}',{allow_enhanced_conversions:true});`}</Script>
        </>
      )}
    </>
  );
}
