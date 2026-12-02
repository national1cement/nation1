/**
 * Utility for tracking conversions and events via Google Tag Manager (dataLayer)
 */

declare global {
  interface Window {
    dataLayer: any[];
  }
}

export const trackEvent = (eventName: string, eventParams: Record<string, any> = {}) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      event: eventName,
      ...eventParams
    });
    console.log(`Event Tracked: ${eventName}`, eventParams);
  }
};

export const trackWhatsAppClick = (productName?: string, location?: string) => {
  trackEvent('whatsapp_conversion', {
    category: 'Conversion',
    label: productName || 'General Inquiry',
    location: location || 'Unknown'
  });
};

export const trackCallClick = (location: string) => {
  trackEvent('call_conversion', {
    category: 'Conversion',
    label: 'Phone Call',
    location: location
  });
};
