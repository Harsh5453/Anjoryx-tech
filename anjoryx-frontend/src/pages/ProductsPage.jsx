import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import ProductShowcase from '../components/ProductShowcase';
import CtaBand from '../sections/CtaBand';
import { products } from '../data/products';

export default function ProductsPage() {
  return (
    <>
      <SEO title="Products" path="/products" description="LeadVexa, ANJORYX Admission and GymOS: products for service businesses, institutes and gyms." />
      <PageHeader title="Products designed to solve everyday challenges." description="LeadVexa has a demo you can try today. Admission and GymOS are coming soon." />
      <h2 className="sr-only">Our products</h2>
      {products.map((p, i) => <ProductShowcase key={p.slug} product={p} flip={i % 2 === 1} />)}
      <CtaBand title="Need something these do not cover?" />
    </>
  );
}
