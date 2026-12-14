import Cookies from 'js-cookie';

export const GA_MEASUREMENT_ID = 'G-Y9J17LH8K6';

const DISABLE_FLAG = `ga-disable-${GA_MEASUREMENT_ID}`;
let isLoaded = false;

/** Load Google Analytics. Only call this once the visitor has consented. */
export const loadAnalytics = () => {
  if (typeof window === 'undefined') return;

  window[DISABLE_FLAG] = false;
  if (isLoaded) return;
  isLoaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the `arguments` object itself, not an array.
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  // Page views are sent from onRouteUpdate so client-side navigation counts.
  window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
};

/** Stop Google Analytics and remove the cookies it set. */
export const disableAnalytics = () => {
  if (typeof window === 'undefined') return;

  window[DISABLE_FLAG] = true;

  const { hostname } = window.location;
  const domains = [undefined, hostname, `.${hostname.replace(/^www\./, '')}`];

  Object.keys(Cookies.get())
    .filter((name) => name === '_ga' || name.startsWith('_ga_'))
    .forEach((name) => {
      domains.forEach((domain) => Cookies.remove(name, { path: '/', domain }));
    });
};

export const trackPageView = () => {
  if (!isLoaded || window[DISABLE_FLAG]) return;

  window.gtag('event', 'page_view', {
    page_location: window.location.href,
    page_title: document.title,
  });
};
