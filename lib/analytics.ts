// Google Analytics 4. Nothing loads until NEXT_PUBLIC_GA_ID holds a Measurement ID (G-XXXXXXXXXX).
const id = (process.env.NEXT_PUBLIC_GA_ID ?? "").trim();
export const GA_ID = /^G-[A-Z0-9]+$/.test(id) ? id : "";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Never pass names, phone numbers, emails or messages here.
export function trackEvent(name: string, params: Record<string, string> = {}) {
  window.gtag?.("event", name, params);
}
