import SectionHeading from '../components/SectionHeading';
import ProductShowcase from '../components/ProductShowcase';
import { products } from '../data/products';

export default function Products() {
  return (
    <section id="products" data-nav="products" aria-labelledby="products-title" className="border-t border-line pt-20 sm:pt-28">
      <div className="container-x">
        <SectionHeading id="products-title" title="Products designed to solve everyday challenges." description="LeadVexa has a demo you can try today. Admission and GymOS are coming soon." />
      </div>
      {products.map((p, i) => <ProductShowcase key={p.slug} product={p} flip={i % 2 === 1} />)}
    </section>
  );
}
