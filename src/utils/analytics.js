/**
 * Privacy-friendly analytics helper.
 *
 * The GA4 tag is only injected at build time when VITE_GA4_MEASUREMENT_ID is
 * configured. Events never include names, email addresses, messages or other
 * inquiry form data.
 */
export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, params);
  }
}
