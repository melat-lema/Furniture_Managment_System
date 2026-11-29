import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useSite } from '../hooks/useSite';
import { site } from '../lib/config';
import { telHref } from '../lib/format';

const LINKS = [
  { href: '#collections', label: 'Collections' },
  { href: '#journey', label: 'Our journey' },
  { href: '#about', label: 'About us' },
  { href: '#showrooms', label: 'Showrooms' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  const { phone } = useSite();
  const socials = Object.entries(site.social).filter((entry): entry is [string, string] => Boolean(entry[1]));

  return (
    <footer className="bg-sand pb-8 pt-16">
      <div className="wrap grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="" className="h-11 w-11 object-contain" />
            <span className="font-display text-2xl font-medium text-charcoal">Gorgeous Furniture</span>
          </div>
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-muted">Furniture made in our own workshop and shown in our showrooms.</p>
        </div>

        <nav aria-label="Footer">
          <p className="eyebrow">Explore</p>
          <ul className="mt-4 space-y-2.5">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-[14px] text-muted transition hover:text-charcoal">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow">Get in touch</p>
          <ul className="mt-4 space-y-2.5">
            {phone && (
              <li>
                <a href={telHref(phone)} className="text-[14px] text-muted transition hover:text-charcoal">
                  {phone}
                </a>
              </li>
            )}
            {socials.map(([name, url]) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[14px] capitalize text-muted transition hover:text-charcoal">
                  {name} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-charcoal/10 pt-6 text-xs text-muted">
        <p>© {new Date().getFullYear()} Gorgeous Furniture. All rights reserved.</p>
        <a href="#top" className="inline-flex items-center gap-1.5 transition hover:text-charcoal">
          Back to top <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
