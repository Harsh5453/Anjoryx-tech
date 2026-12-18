import SectionHeading from '../components/SectionHeading';
import WorkList from '../components/WorkList';

export default function Portfolio() {
  return (
    <section data-nav="portfolio" aria-labelledby="work-title" className="section border-t border-line">
      <div className="container-x">
        <SectionHeading id="work-title" title="Work you can look into." description="What we have actually built, with no inflated numbers." />
        <WorkList />
      </div>
    </section>
  );
}
