import { useSiteMetadata } from '~/hooks/useSiteMetadata';

const DEFAULT_KEYWORDS = ['photography', 'exhibition', 'HIV', 'Bristol'];

const Seo = ({
  title,
  description,
  image = '/logo-white.png',
  keywords = DEFAULT_KEYWORDS,
  pathname = '',
  children,
}) => {
  const {
    title: siteTitle,
    description: siteDescription,
    author,
    siteUrl,
  } = useSiteMetadata();

  const fullTitle = `${title} | ${siteTitle}`;
  const metaDescription = description || siteDescription;
  const imageUrl = `${siteUrl}${image}`;
  const url = `${siteUrl}${pathname}`;

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      {keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(', ')} />
      )}
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:creator" content={author} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      {children}
    </>
  );
};

export default Seo;
