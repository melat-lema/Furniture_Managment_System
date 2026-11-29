import Gallery, { type Slot } from '../components/Gallery';
import { TextPlaceholder } from '../components/ui/Placeholders';
import Reveal from '../components/ui/Reveal';
import { company } from '../content/company';

const SLOTS: Slot[] = [
  { label: 'Year-end program: photo 1', file: 'year-end-1.jpg', className: 'col-span-6 row-span-2 md:col-span-4' },
  { label: 'Year-end program: photo 2', file: 'year-end-2.jpg', className: 'col-span-3 row-span-1 md:col-span-2' },
  { label: 'Year-end program: photo 3', file: 'year-end-3.jpg', className: 'col-span-3 row-span-1 md:col-span-2' },
  { label: 'Year-end program: photo 4', file: 'year-end-4.jpg', className: 'col-span-3 row-span-1 md:col-span-3' },
  { label: 'Year-end program: photo 5', file: 'year-end-5.jpg', className: 'col-span-3 row-span-1 md:col-span-3' },
];

/** The company's annual year-end program for its employees. */
export default function Events() {
  const { description, when, where, photos } = company.yearEnd;
  const details = [
    { label: 'When', value: when },
    { label: 'Where', value: where },
  ].filter((detail): detail is { label: string; value: string } => Boolean(detail.value));

  return (
    <section id="events" className="section-y bg-cream">
      <div className="wrap grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <Reveal>
            <p className="eyebrow">Our people</p>
            <h2 className="h2 mt-4">
              Thank you, <span className="accent">every year.</span>
            </h2>
          </Reveal>

          <div className="mt-6 space-y-4">
            {description.map((paragraph, index) => (
              <Reveal key={paragraph} delay={0.06 + index * 0.06}>
                <p className="lead">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            {details.length > 0 ? (
              <dl className="mt-8 grid max-w-xs gap-4 border-t border-charcoal/10 pt-6">
                {details.map((detail) => (
                  <div key={detail.label}>
                    <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-faint">{detail.label}</dt>
                    <dd className="mt-0.5 text-charcoal">{detail.value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <div className="mt-8 max-w-sm">
                <TextPlaceholder>The date and place of the latest year-end program, if you want to share them.</TextPlaceholder>
              </div>
            )}
          </Reveal>
        </div>

        <Gallery photos={photos} slots={SLOTS} />
      </div>
    </section>
  );
}
