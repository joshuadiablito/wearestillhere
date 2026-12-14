import '@fontsource/arimo/400.css';
import '@fontsource/arimo/700.css';
import 'react-image-gallery/styles/image-gallery.css';

import Layout from './src/components/Layout';
import { loadAnalytics, trackPageView } from './src/utils/analytics';
import { getConsent } from './src/utils/consent';

export const wrapPageElement = ({ element }) => <Layout>{element}</Layout>;

export const onClientEntry = () => {
  if (getConsent() === 'granted') {
    loadAnalytics();
  }
};

export const onRouteUpdate = () => {
  // Wait for the Head API to update document.title before recording the view.
  setTimeout(trackPageView, 50);
};
