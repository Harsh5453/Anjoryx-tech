import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import PriceCard from '../components/PriceCard';
import CtaBand from '../sections/CtaBand';
import { pricingTiers, pricingDisclaimer } from '../data/pricing';

export default function PricingPage() {
  return (
    <>
      <SEO title="Pricing" path="/pricing" description="Starting prices for websites, web applications, MVPs and automation from ANJORYX Technologies." />
      <PageHeader title="Transparent starting points." description={pricingDisclaimer} />
      <section className="section">
        <div className="container-x grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pricingTiers.map((tier) => <PriceCard key={tier.name} tier={tier} />)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
