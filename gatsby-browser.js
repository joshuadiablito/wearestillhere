import '@fontsource/arimo/400.css';
import '@fontsource/arimo/700.css';
import 'react-image-gallery/styles/image-gallery.css';
import 'react-h5-audio-player/lib/styles.css';

import Layout from './src/components/Layout';

export const wrapPageElement = ({ element }) => <Layout>{element}</Layout>;
