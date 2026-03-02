const GA_ID = 'G-PLACEHOLDER';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

function trackEvent(eventName: string, params?: Record<string, string>) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, { landing_page: 'cafe_usa_v2', ...params });
  }
}

export const trackWhatsAppClick = (location: string) =>
  trackEvent('cafe_usa_v2__whatsapp_click', { click_location: location });

export const trackEmailClick = (location: string) =>
  trackEvent('cafe_usa_v2__email_click', { click_location: location });

export const trackSocialClick = (platform: string) =>
  trackEvent('cafe_usa_v2__social_click', { platform });

export const initScrollTracking = () => {
  if (typeof window === 'undefined') return;
  const depths = [25, 50, 75, 90];
  const fired = new Set<number>();

  window.addEventListener('scroll', () => {
    const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    depths.forEach(d => {
      if (scrolled >= d && !fired.has(d)) {
        fired.add(d);
        trackEvent('cafe_usa_v2__scroll_depth', { depth: `${d}` });
      }
    });
  }, { passive: true });
};
