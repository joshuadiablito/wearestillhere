import Cookies from 'js-cookie';

import { disableAnalytics, loadAnalytics, trackPageView } from './analytics';

// 'true' was used by the original "Accept" banner, so existing visitors who
// accepted are treated as having consented.
const COOKIE_NAME = 'cookie-policy';
const COOKIE_OPTIONS = { expires: 365, sameSite: 'lax' };

const listeners = new Set();
const notify = () => listeners.forEach((listener) => listener());

/** @returns {'granted' | 'denied' | 'unset'} */
export const getConsent = () => {
  const value = Cookies.get(COOKIE_NAME);
  if (value === 'true') return 'granted';
  if (value === 'false') return 'denied';
  return 'unset';
};

export const setConsent = (granted) => {
  Cookies.set(COOKIE_NAME, String(granted), COOKIE_OPTIONS);

  if (granted) {
    loadAnalytics();
    // Count the page the visitor accepted on; later pages use onRouteUpdate.
    trackPageView();
  } else {
    disableAnalytics();
  }

  notify();
};

/** Forget the visitor's choice so the cookie notice is shown again. */
export const resetConsent = () => {
  Cookies.remove(COOKIE_NAME);
  disableAnalytics();
  notify();
};

export const subscribeToConsent = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
