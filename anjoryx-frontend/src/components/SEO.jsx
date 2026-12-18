import { Helmet } from 'react-helmet-async';
import { SITE_URL } from '../utils/config';

const DEFAULT_DESCRIPTION =
  'ANJORYX Technologies builds websites, web applications, APIs, business automation and software products for institutes, gyms and growing businesses.';

export default function SEO({ title, description = DEFAULT_DESCRIPTION, path = '/', noIndex = false }) {
  const fullTitle = title ? `${title} | ANJORYX Technologies` : 'ANJORYX Technologies — Engineering the Next Era';
  const url = `${SITE_URL}${path === '/' ? '/' : path.replace(/\/$/, '')}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {!noIndex && <link rel="canonical" href={url} />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${SITE_URL}/og-image.png`} />
      <meta name="twitter:image" content={`${SITE_URL}/og-image.png`} />
      {noIndex && <meta name="robots" content="noindex" />}
    </Helmet>
  );
}
