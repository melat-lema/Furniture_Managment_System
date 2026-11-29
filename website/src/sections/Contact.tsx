import { Clock, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { useState, type FormEvent, type ReactNode } from 'react';
import { Button, LinkButton } from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import { useSite } from '../hooks/useSite';
import { site } from '../lib/config';
import { telHref } from '../lib/format';

const PHONE_PATTERN = /^[+\d][\d\s-]{6,19}$/;

interface Errors {
  name?: string;
  phone?: string;
}

function ContactLine({ href, icon, children, external = false, delay = 0 }: { href?: string; icon: ReactNode; children: ReactNode; external?: boolean; delay?: number }) {
  const inner = (
    <>
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-wood-500 shadow-sm">{icon}</span>
      <span>{children}</span>
    </>
  );
  return (
    <li>
      <Reveal from="left" y={16} delay={delay}>
        {href ? (
          <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="flex items-center gap-4 text-charcoal transition hover:text-wood-600">
            {inner}
          </a>
        ) : (
          <p className="flex items-center gap-4 text-charcoal">{inner}</p>
        )}
      </Reveal>
    </li>
  );
}

export default function Contact() {
  const { data, phone, whatsapp, hours } = useSite();
  const [name, setName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [interest, setInterest] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const canSend = Boolean(whatsapp || site.email);
  const options = [...data.categories.map((category) => category.name), 'Something custom', 'Not sure yet'];

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const next: Errors = {};
    if (name.trim().length < 2) next.name = 'Please tell us your name.';
    if (!PHONE_PATTERN.test(contactPhone.trim())) next.phone = 'Please enter a phone number we can call, for example +251 911 000000.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const text = [
      `Hello Gorgeous Furniture, my name is ${name.trim()}.`,
      interest ? `I am interested in: ${interest}.` : '',
      message.trim(),
      `Please call me on ${contactPhone.trim()}.`,
    ]
      .filter(Boolean)
      .join('\n');

    // the message opens in the person's own WhatsApp (or email app); nothing is stored on a server
    const url = whatsapp
      ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`
      : `mailto:${site.email}?subject=${encodeURIComponent('Enquiry from the website')}&body=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const field = 'w-full rounded-xl border bg-ivory px-4 py-3 text-base text-charcoal outline-none transition placeholder:text-faint focus:border-wood-500 sm:text-sm';
  const label = 'mb-1.5 block text-[13px] font-medium text-charcoal';

  return (
    <section id="contact" className="section-y bg-cream">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title={
              <>
                Let us furnish <span className="accent">your space.</span>
              </>
            }
            text="Tell us what you are looking for and our team will get back to you. Prefer to talk? Call or visit us."
          />

          <ul className="mt-10 space-y-4">
            {phone && (
              <ContactLine href={telHref(phone)} icon={<Phone className="h-4 w-4" aria-hidden="true" />}>
                {phone}
              </ContactLine>
            )}
            {whatsapp && (
              <ContactLine href={`https://wa.me/${whatsapp}`} external delay={0.05} icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}>
                Chat on WhatsApp
              </ContactLine>
            )}
            {site.email && (
              <ContactLine href={`mailto:${site.email}`} delay={0.1} icon={<Mail className="h-4 w-4" aria-hidden="true" />}>
                {site.email}
              </ContactLine>
            )}
            {hours && (
              <ContactLine delay={0.15} icon={<Clock className="h-4 w-4" aria-hidden="true" />}>
                {hours}
              </ContactLine>
            )}
          </ul>
        </div>

        <Reveal from="right" y={30}>
          {canSend ? (
            <form onSubmit={onSubmit} noValidate className="rounded-3xl bg-white p-7 shadow-[0_20px_50px_-30px_rgb(43_39_36/0.25)] sm:p-9">
              {sent ? (
                <div role="status" className="flex flex-col items-center gap-3 py-8 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cream text-wood-500">
                    <Send className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="font-display text-2xl text-charcoal">Thank you!</p>
                  <p className="max-w-xs text-muted">Your message is ready in {whatsapp ? 'WhatsApp' : 'your email app'}. Press send there and we will reply soon.</p>
                  <Button variant="outline" onClick={() => setSent(false)}>
                    Write another message
                  </Button>
                </div>
              ) : (
                <div className="space-y-5">
                  <div>
                    <label htmlFor="c-name" className={label}>
                      Your name
                    </label>
                    <input id="c-name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} aria-invalid={errors.name ? true : undefined} className={`${field} ${errors.name ? 'border-red-400' : 'border-charcoal/12'}`} />
                    {errors.name && <p role="alert" className="mt-1.5 text-[13px] text-red-600">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-phone" className={label}>
                      Phone number
                    </label>
                    <input id="c-phone" type="tel" autoComplete="tel" placeholder="+251 911 000000" value={contactPhone} onChange={(event) => setContactPhone(event.target.value)} aria-invalid={errors.phone ? true : undefined} className={`${field} ${errors.phone ? 'border-red-400' : 'border-charcoal/12'}`} />
                    {errors.phone && <p role="alert" className="mt-1.5 text-[13px] text-red-600">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-interest" className={label}>
                      What are you looking for?
                    </label>
                    <select id="c-interest" value={interest} onChange={(event) => setInterest(event.target.value)} className={`${field} border-charcoal/12`}>
                      <option value="">Choose one (optional)</option>
                      {options.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="c-message" className={label}>
                      Message (optional)
                    </label>
                    <textarea id="c-message" rows={4} maxLength={600} value={message} onChange={(event) => setMessage(event.target.value)} className={`${field} resize-none border-charcoal/12`} placeholder="Room size, colours, when you need it…" />
                  </div>
                  <Button type="submit" className="w-full" icon={<Send className="h-3.5 w-3.5" aria-hidden="true" />}>
                    {whatsapp ? 'Send on WhatsApp' : 'Send by email'}
                  </Button>
                </div>
              )}
            </form>
          ) : (
            <div className="rounded-3xl bg-white p-10 text-center shadow-[0_20px_50px_-30px_rgb(43_39_36/0.25)]">
              <p className="font-display text-2xl text-charcoal">The best way to choose is to visit.</p>
              <p className="mx-auto mt-2 max-w-sm text-muted">Our showroom team is happy to help you in person.</p>
              <div className="mt-7 flex justify-center">
                <LinkButton href="#showrooms">Find a showroom</LinkButton>
              </div>
              {import.meta.env.DEV && <p className="mt-6 text-xs text-wood-600">Developer note: set VITE_WHATSAPP or VITE_EMAIL in website/.env to turn on the message form.</p>}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
