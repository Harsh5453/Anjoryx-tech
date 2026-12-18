import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import SEO from '../components/SEO';
import Button from '../components/Button';
import CtaBand from '../sections/CtaBand';
import NotFound from './NotFound';
import { projects } from '../data/projects';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return <NotFound />;
  const { lifecycle } = project;

  return (
    <>
      <SEO title={`${project.name} case study`} path={`/portfolio/${project.slug}`} description={project.description} />
      <header className="border-b border-line bg-wash pb-14 pt-32 sm:pt-40">
        <div className="container-x rise">
          <Link to="/portfolio" className="text-link py-2"><ArrowLeft size={15} aria-hidden="true" /> All work</Link>
          <h1 className="display-lg mt-6">{project.name}</h1>
          <p className="mt-3 text-xl font-semibold text-ink">{project.tagline}</p>
          <p className="lead mt-4 max-w-2xl">{project.description}</p>
          <p className="mt-5 max-w-2xl text-sm"><span className="font-semibold text-ink">Built with:</span> {project.technology.join(', ')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={project.liveUrl}>Live demo <ExternalLink size={15} aria-hidden="true" /></Button>
            <Button href={project.githubUrl} variant="secondary">GitHub <Github size={15} aria-hidden="true" /></Button>
          </div>
        </div>
      </header>

      <div className="container-x py-12 sm:py-16">
        <img src={project.image} alt={project.imageAlt} width="1440" height="600" className="h-auto w-full rounded-xl border border-line shadow-panel" />
      </div>

      {lifecycle && (
        <section aria-labelledby="life" className="container-x pb-14">
          <h2 id="life" className="mb-6 text-2xl font-semibold">{lifecycle.title}</h2>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none">
            {lifecycle.steps.map((s, i) => (
              <li key={s} className="border-t-[3px] border-brand pt-3 font-semibold text-ink">
                <span className="mr-2 text-brandText">{i + 1}.</span>{s}
              </li>
            ))}
          </ol>
        </section>
      )}

      <dl className="container-x pb-20">
        {project.blocks.map(([title, text]) => (
          <div key={title} className="grid gap-2 border-t border-line py-8 md:grid-cols-[1fr_2fr] md:gap-10">
            <dt className="font-display text-2xl font-semibold text-ink">{title}</dt>
            <dd className="max-w-2xl text-lg leading-relaxed">{text}</dd>
          </div>
        ))}
      </dl>
      <CtaBand />
    </>
  );
}
