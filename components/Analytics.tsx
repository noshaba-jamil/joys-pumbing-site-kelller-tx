"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GA_ID, trackEvent } from "@/lib/analytics";

// Loads GA4 and counts every click on a phone link, wherever it sits on the page.
export default function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest('a[href^="tel:"]') : null;
      if (!link) return;
      const area = link.closest("header, footer, main")?.tagName.toLowerCase() ?? "bar";
      trackEvent("phone_click", { link_area: area });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script id="ga-init">
        {`window.dataLayer = window.dataLayer || [];
window.gtag = function(){dataLayer.push(arguments);};
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
      {/* Loads once the page is idle so it doesn't compete with the main image. Earlier events wait in dataLayer. */}
      <Script strategy="lazyOnload" src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
    </>
  );
}
