import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../utils/config';
import { services } from '../data/services';
import { products } from '../data/products';
import { NAV_LINKS } from '../data/site';

const COLUMNS = [
  { title: 'Services', links: services.map((s) => ({ label: s.title, to: `/services#${s.slug}` })) },
  { title: 'Products', links: products.map((p) => ({ label: p.name, to: `/products/${p.slug}` })) },
  {
    title: 'Company',
    links: [
      ...NAV_LINKS.map(({ label, to }) => ({ label, to })),
      { label: 'Pricing', to: '/pricing' },
      { label: 'Contact', to: '/contact' },
    ],
  },
];

export default function Footer() {
  const socials = [
    { label: 'LinkedIn', href: SOCIAL_LINKS.linkedin, icon: Linkedin },
    { label: 'GitHub', href: SOCIAL_LINKS.github, icon: Github },
    { label: 'WhatsApp', href: SOCIAL_LINKS.whatsapp, icon: MessageCircle },
  ].filter((s) => s.href);

  return (
    <footer className="bg-navy text-slate-300">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="sm:col-span-3 lg:col-span-1">
          <Logo onDark />
          <p className="mt-5 font-display text-xl font-semibold text-white">Engineering the Next Era.</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">
            A software and technology company building practical digital products, web applications and custom software.
          </p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-5 inline-flex items-center gap-2 py-1 text-sm font-semibold text-white hover:text-teal">
            <Mail size={16} aria-hidden="true" />
            <span className="break-all">{CONTACT_EMAIL}</span>
          </a>
          <ul className="mt-5 flex gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 hover:border-teal hover:text-white">
                  <Icon size={17} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={`Footer: ${col.title}`}>
            <h2 className="mb-4 text-base font-semibold !text-white">{col.title}</h2>
            <ul className="space-y-2.5">
              {col.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="inline-block py-0.5 text-sm hover:text-white hover:underline">{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10 py-6">
        <p className="container-x text-sm text-slate-400">© {new Date().getFullYear()} ANJORYX Technologies. All rights reserved.</p>
      </div>
    </footer>
  );
}
