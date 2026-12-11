import { MapPin, Navigation, Phone } from 'lucide-react';
import type { PointerEvent } from 'react';
import { LinkButton } from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import { useSite } from '../hooks/useSite';
import { site } from '../lib/config';
import { mapsHref, telHref } from '../lib/format';

/** A very soft light follows the cursor across each card. */
function spotlight(event: PointerEvent<HTMLElement>): void {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--x', `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty('--y', `${event.clientY - box.top}px`);
}

export default function Showrooms() {
  const { data, phone } = useSite();

  return (
    <section id="showrooms" className="section-y bg-white">
      <div className="wrap">
        <SectionHeading
          eyebrow="Showrooms"
          title={
            <>
              Come and <span className="accent">sit with us.</span>
            </>
          }
          text="Nothing replaces sitting in a piece. Visit a showroom and our team will help you choose."
        />

        {data.showrooms.length === 0 ? (
          <Reveal className="mt-12">
            <div className="rounded-2xl bg-cream p-10 text-center text-muted">
              {phone ? (
                <>
                  Call us on{' '}
                  <a href={telHref(phone)} className="font-medium text-charcoal underline decoration-wood-300 underline-offset-4">
                    {phone}
                  </a>{' '}
                  and we will tell you the nearest showroom.
                </>
              ) : (
                'Our showroom details are coming soon.'
              )}
            </div>
          </Reveal>
        ) : (
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {data.showrooms.map((showroom, index) => (
              <li key={showroom.id}>
                <Reveal delay={(index % 3) * 0.08} className="h-full">
                  <article onPointerMove={spotlight} className="group relative h-full overflow-hidden rounded-2xl border border-charcoal/10 bg-white p-7 transition duration-500 hover:border-wood-300">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
                      style={{ background: 'radial-gradient(280px circle at var(--x, 50%) var(--y, 50%), rgb(199 171 130 / 0.16), transparent 70%)' }}
                    />
                    <div className="relative">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-wood-500">
                        <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <h3 className="h3 mt-5">{showroom.name}</h3>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{showroom.address ?? 'Please call us for the address.'}</p>
                      {showroom.phone && (
                        <p className="mt-3">
                          <a href={telHref(showroom.phone)} className="inline-flex items-center gap-2 text-[14px] font-medium text-charcoal transition hover:text-wood-600">
                            <Phone className="h-3.5 w-3.5 text-wood-500" aria-hidden="true" />
                            {showroom.phone}
                          </a>
                        </p>
                      )}

                      <div className="mt-6">
                        <LinkButton
                          href={mapsHref(`${showroom.name} ${showroom.address ?? ''} ${site.city ?? ''}`.trim())}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5! py-2.5!"
                          icon={<Navigation className="h-3.5 w-3.5" aria-hidden="true" />}
                        >
                          Get directions
                        </LinkButton>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
