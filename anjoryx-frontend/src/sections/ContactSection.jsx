import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../utils/config';

export default function ContactSection({ as: Heading = 'h2', className = 'section border-t border-line' }) {
  const links = [
    { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, icon: Mail },
    { label: 'WhatsApp', href: SOCIAL_LINKS.whatsapp, icon: MessageCircle },
    { label: 'LinkedIn', href: SOCIAL_LINKS.linkedin, icon: Linkedin },
    { label: 'GitHub', href: SOCIAL_LINKS.github, icon: Github },
  ].filter((l) => l.href);

  return (
    <section id="contact" aria-labelledby="contact-title" className={`bg-wash ${className}`}>
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="min-w-0">
          <Heading id="contact-title" className="display-lg">Have an idea? Let’s build something meaningful.</Heading>
          <p className="lead mt-6 max-w-md">Tell us what you are working on. A few lines are enough to start.</p>
          <ul className="mt-8 border-t border-line">
            {links.map(({ label, href, icon: Icon }) => (
              <li key={label} className="border-b border-line">
                <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="flex min-h-[56px] items-center gap-3 font-semibold text-ink hover:text-brandText">
                  <Icon size={18} aria-hidden="true" className="shrink-0 text-brand" />
                  <span className="min-w-0 break-all">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
