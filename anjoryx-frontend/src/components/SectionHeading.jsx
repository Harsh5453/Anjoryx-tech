import Reveal from './Reveal';

export default function SectionHeading({ title, description, id, className = '' }) {
  return (
    <Reveal className={`mb-12 max-w-3xl sm:mb-16 ${className}`}>
      <h2 id={id} className="display-lg">{title}</h2>
      {description && <p className="lead mt-5 max-w-2xl">{description}</p>}
    </Reveal>
  );
}
