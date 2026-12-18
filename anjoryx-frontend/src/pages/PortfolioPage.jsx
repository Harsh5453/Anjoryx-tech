import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import WorkList from '../components/WorkList';
import CtaBand from '../sections/CtaBand';

export default function PortfolioPage() {
  return (
    <>
      <SEO title="Portfolio" path="/portfolio" description="Projects by ANJORYX Technologies: ShareUp and LeadVexa, with live demos and source code." />
      <PageHeader title="Work you can look into." description="What we have actually built, with no inflated numbers." />
      <section className="section">
        <div className="container-x">
          <h2 className="sr-only">Projects</h2>
          <WorkList />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
