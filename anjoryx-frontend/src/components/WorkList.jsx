import { Link } from 'react-router-dom';
import { ExternalLink, Github } from 'lucide-react';
import Button from './Button';
import Reveal from './Reveal';
import { projects } from '../data/projects';

function Tech({ items }) {
  if (!items.length) return null;
  return (
    <div className="mt-5">
      <p className="text-sm font-semibold text-ink">Built with</p>
      <p className="mt-1 text-sm leading-relaxed">{items.join(', ')}</p>
    </div>
  );
}

export default function WorkList() {
  return (
    <div className="space-y-14">
      {projects.map((p, i) => (
        <Reveal key={p.slug}>
          <article aria-label={p.name} className={`grid items-center gap-8 lg:gap-12 ${i % 2 ? 'lg:grid-cols-[1fr_1.35fr]' : 'lg:grid-cols-[1.35fr_1fr]'}`}>
            <Link to={`/portfolio/${p.slug}`} tabIndex={-1} aria-hidden="true" className={`group block overflow-hidden rounded-xl border border-line shadow-panel ${i % 2 ? 'lg:order-2' : ''}`}>
              <img src={p.image} alt={p.imageAlt} width="1440" height="600" loading="lazy" decoding="async" className="aspect-[12/5] w-full object-cover object-left transition-transform duration-500 group-hover:scale-[1.03]" />
            </Link>
            <div>
              <h3 className="text-3xl font-bold tracking-tight">{p.name}</h3>
              <p className="mt-1 font-semibold text-ink">{p.tagline}</p>
              <p className="mt-3 leading-relaxed">{p.description}</p>
              <Tech items={p.technology} />
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button to={`/portfolio/${p.slug}`} variant="secondary">Read case study</Button>
                <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="text-link">Live demo <ExternalLink size={14} aria-hidden="true" /></a>
                <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="text-link">GitHub <Github size={14} aria-hidden="true" /></a>
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
