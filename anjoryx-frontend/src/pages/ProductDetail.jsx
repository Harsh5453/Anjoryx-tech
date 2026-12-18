import { Link, useParams } from 'react-router-dom';
import { Clock } from 'lucide-react';
import SEO from '../components/SEO';
import Button from '../components/Button';
import ProductMock from '../components/mockups/ProductMock';
import { PRODUCT_THEME } from '../components/ProductShowcase';
import NotFound from './NotFound';
import { products, STATUS } from '../data/products';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  if (!product) return <NotFound />;

  const t = PRODUCT_THEME[product.slug];
  const status = STATUS[product.status];
  const enquiry = `/contact?type=${encodeURIComponent(`${product.name} enquiry`)}`;

  return (
    <>
      <SEO title={product.name} path={`/products/${product.slug}`} description={product.description} />
      <header className={`pb-16 pt-32 sm:pb-24 sm:pt-44 ${t.section}`}>
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="rise min-w-0">
            <h1 className={`display-lg ${t.title}`}>{product.name}</h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed">{product.description}</p>
            <p className={`mt-4 font-semibold ${t.strong}`}>Made for: {product.audience.toLowerCase()}.</p>
            <p className={`mt-4 flex max-w-lg items-start gap-2 font-semibold ${t.strong}`}>
              <Clock size={18} aria-hidden="true" className={`mt-0.5 shrink-0 ${t.mark}`} />
              {status.note}
            </p>
            <div className="mt-8 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
              {product.liveUrl && <Button href={product.liveUrl} variant={t.button}>{product.status === 'demo' ? 'Try the live demo' : `Open ${product.name}`}</Button>}
              <Button to={enquiry} variant={product.liveUrl ? 'secondary' : t.button}>
                {product.status === 'planned' ? 'Register interest' : 'Request a demo'}
              </Button>
            </div>
          </div>
          <div className="min-w-0">
            <div className={`rounded-xl p-3 sm:p-8 ${t.stage}`}><ProductMock slug={product.slug} /></div>
            <p className="mt-3 text-xs">{status.caption}</p>
          </div>
        </div>
      </header>

      <section className="section" aria-labelledby="features-title">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 id="features-title" className="display-lg">{status.featureTitle}</h2>
          <dl className="border-t-2 border-ink">
            {product.features.map(([name, text]) => (
              <div key={name} className="grid gap-1 border-b border-line py-6 sm:grid-cols-[1fr_1.4fr] sm:gap-8">
                <dt className="font-display text-xl font-semibold text-ink">{name}</dt>
                <dd className="leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <nav aria-label="Other products" className="border-t border-line bg-wash py-12">
        <div className="container-x flex flex-wrap items-center gap-x-8 gap-y-3">
          <p className="font-semibold text-ink">Other products</p>
          {products.filter((p) => p.slug !== slug).map((p) => (
            <Link key={p.slug} to={`/products/${p.slug}`} className="text-link py-2">{p.name}</Link>
          ))}
        </div>
      </nav>
    </>
  );
}
