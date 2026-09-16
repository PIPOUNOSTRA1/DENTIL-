// Tracking utilities for Meta Pixel and TikTok Pixel
// These are placeholder functions ready to be connected to real pixels

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    ttq?: {
      track: (...args: unknown[]) => void;
      page: () => void;
    };
  }
}

// Meta Pixel Events
export const trackMetaEvent = (eventName: string, params?: Record<string, unknown>) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', eventName, params);
  }
  if (process.env.NODE_ENV === 'development') {
    console.log(`[Meta Pixel] ${eventName}`, params);
  }
};

// TikTok Pixel Events
export const trackTikTokEvent = (eventName: string, params?: Record<string, unknown>) => {
  if (typeof window !== 'undefined' && window.ttq) {
    window.ttq.track(eventName, params);
  }
  if (process.env.NODE_ENV === 'development') {
    console.log(`[TikTok Pixel] ${eventName}`, params);
  }
};

// Combined tracking
export const trackEvent = (eventName: string, params?: Record<string, unknown>) => {
  trackMetaEvent(eventName, params);
  trackTikTokEvent(eventName, params);
};

// Specific Events
export const trackPageView = () => {
  trackMetaEvent('PageView');
  if (typeof window !== 'undefined' && window.ttq) {
    window.ttq.page();
  }
};

export const trackViewContent = (productName: string, price: number) => {
  trackEvent('ViewContent', {
    content_name: productName,
    content_type: 'product',
    value: price,
    currency: 'OMR',
  });
};

export const trackInitiateCheckout = (productName: string, price: number, quantity: number) => {
  trackEvent('InitiateCheckout', {
    content_name: productName,
    value: price * quantity,
    currency: 'OMR',
    num_items: quantity,
  });
};

export const trackLead = (productName: string, price: number) => {
  trackMetaEvent('Lead', {
    content_name: productName,
    value: price,
    currency: 'OMR',
  });
  trackTikTokEvent('SubmitForm', {
    content_name: productName,
    value: price,
    currency: 'OMR',
  });
};

export const trackPurchase = (productName: string, price: number, quantity: number) => {
  trackMetaEvent('Purchase', {
    content_name: productName,
    value: price * quantity,
    currency: 'OMR',
    num_items: quantity,
  });
  trackTikTokEvent('CompletePayment', {
    content_name: productName,
    value: price * quantity,
    currency: 'OMR',
    num_items: quantity,
  });
};

export const trackContact = (channel: string = 'whatsapp') => {
  trackMetaEvent('Contact', {
    content_name: channel,
  });
  trackTikTokEvent('Contact', {
    content_name: channel,
  });
};

// UTM Tracking
export const getUTMParams = (): Record<string, string> => {
  if (typeof window === 'undefined') return {};
  
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
    utm_content: params.get('utm_content') || '',
    utm_term: params.get('utm_term') || '',
  };
};
