import Layout from './src/components/Layout';

export const onRenderBody = ({ setHtmlAttributes }) => {
  setHtmlAttributes({ lang: 'en' });
};

export const wrapPageElement = ({ element }) => <Layout>{element}</Layout>;
