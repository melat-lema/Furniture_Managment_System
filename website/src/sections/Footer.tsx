import { ArrowUp, Mail, MessageCircle, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { InstagramIcon, TelegramIcon, TikTokIcon } from '../components/ui/SocialIcons';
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

/** One contact line: a small icon and the text, as a link. */
function ContactLine({ href, icon, children, external = false }: { href: string; icon: ReactNode; children: ReactNode; external?: boolean }) {
  return (
    <li>
      <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="inline-flex items-center gap-2.5 text-[14px] text-muted transition hover:text-charcoal">
        <span className="text-wood-500">{icon}</span>
        {children}
      </a>
    </li>
  );
}

export default function Footer() {
  const { phone, whatsapp } = useSite();
const socials = [
  { name: 'Telegram', url: site.social.telegram, icon: <TelegramIcon /> },
  { name: 'Instagram', url: site.social.instagram, icon: <InstagramIcon /> },
  { name: 'TikTok', url: site.social.tiktok, icon: <TikTokIcon /> },
].flatMap((social) => social.url ? [{ name: social.name, url: social.url, icon: social.icon }] : []); const hasContact = Boolean(phone || site.email || whatsapp);
console.log('Social URLs:', site.social);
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

          {hasContact && (
            <ul className="mt-4 space-y-2.5">
              {phone && (
                <ContactLine href={telHref(phone)} icon={<Phone className="h-4 w-4" aria-hidden="true" />}>
                  {phone}
                </ContactLine>
              )}
              {site.email && (
                <ContactLine href={`mailto:${site.email}`} icon={<Mail className="h-4 w-4" aria-hidden="true" />}>
                  {site.email}
                </ContactLine>
              )}
              {whatsapp && (
                <ContactLine href={`https://wa.me/${whatsapp}`} external icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}>
                  Chat on WhatsApp
                </ContactLine>
              )}
            </ul>
          )}

          {socials.length > 0 && (
            <ul className={`flex gap-3 ${hasContact ? 'mt-5' : 'mt-4'}`} aria-label="Social media">
              {socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition hover:border-charcoal hover:bg-charcoal hover:text-white"
                  >
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
          )}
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