import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { Hammer, Sofa, Store, Warehouse, type LucideIcon } from 'lucide-react';
import { useRef, useState, type ReactNode } from 'react';
import { company, type Photo } from '../content/company';
import { PhotoPlaceholder } from '../components/ui/Placeholders';

interface Step {
  key: keyof typeof company.journey;
  icon: LucideIcon;
  title: string;
  text: string;
  file: string;
  label: string;
}

// These four steps describe how the business really works: one workshop, one store, several showrooms.
const STEPS: Step[] = [
  { key: 'workshop', icon: Hammer, title: 'Made in our workshop', text: 'Every piece starts in our own workshop, where our team builds it.', file: 'journey-workshop.jpg', label: 'Photo of the workshop' },
  { key: 'store', icon: Warehouse, title: 'Kept in our store', text: 'Finished pieces are kept in our store until a showroom needs them.', file: 'journey-store.jpg', label: 'Photo of the store' },
  { key: 'showroom', icon: Store, title: 'Shown in our showrooms', text: 'At the showroom you can see a piece in person, sit in it and ask our team about it.', file: 'journey-showroom.jpg', label: 'Photo of a showroom' },
  { key: 'home', icon: Sofa, title: 'Chosen with our team', text: 'Pay at the showroom by cash, bank transfer, Telebirr or CBE Birr. You always receive a receipt.', file: 'journey-home.jpg', label: 'Photo of a finished piece' },
];

const SIZE = 1 / STEPS.length; // each step owns an equal slice of the scroll
const EDGE = 0.14 * SIZE; // how long the melt from one step into the next takes
const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

/**
 * How visible step `index` is (0 to 1) at scroll progress `p`.
 * It fades in around the start of its slice and out around the end, so neighbours overlap briefly.
 * The first step is fully visible from the top and the last stays visible to the bottom.
 */
function visibility(index: number, p: number): number {
  const fadeIn = index === 0 ? 1 : clamp01((p - (index * SIZE - EDGE)) / (2 * EDGE));
  const fadeOut = index === STEPS.length - 1 ? 1 : clamp01(((index + 1) * SIZE + EDGE - p) / (2 * EDGE));
  return Math.min(fadeIn, fadeOut);
}

/** One layer of the stack. When it is not the visible one it is fully hidden (and hidden from screen readers too). */
function Layer({ index, p, kind, children }: { index: number; p: number; kind: 'image' | 'text'; children: ReactNode }) {
  const opacity = visibility(index, p);
  // the picture settles from slightly zoomed to rest; the words rise a little as they appear
  const settle = clamp01((p - (index * SIZE - EDGE)) / (SIZE + 2 * EDGE));
  const transform = kind === 'image' ? `scale(${1.07 - 0.07 * settle})` : `translateY(${(1 - opacity) * 14}px)`;

  return (
    <div
      aria-hidden={opacity < 0.5}
      className="absolute inset-0"
      style={{ opacity, transform, visibility: opacity < 0.01 ? 'hidden' : 'visible', pointerEvents: opacity < 0.5 ? 'none' : 'auto' }}
    >
      {children}
    </div>
  );
}

function StepPhoto({ step, photo }: { step: Step; photo: Photo | null }) {
  return photo ? <img src={photo.src} alt={photo.alt} loading="lazy" className="h-full w-full object-cover" /> : <PhotoPlaceholder label={step.label} file={step.file} />;
}

export default function Journey() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  useMotionValueEvent(scrollYProgress, 'change', (value) => setP(clamp01(value)));
  const active = Math.min(STEPS.length - 1, Math.floor(p * STEPS.length));

  const heading = (
    <>
      <p className="eyebrow">Our journey</p>
      <h2 className="h2 mt-4">
        From our workshop to <span className="accent">your home.</span>
      </h2>
    </>
  );

  // people who prefer less motion get the same story as a simple list
  if (reduce) {
    return (
      <section id="journey" className="section-y bg-cream">
        <div className="wrap">
          <div className="max-w-xl">{heading}</div>
          <ol className="mt-12 space-y-12">
            {STEPS.map((step) => (
              <li key={step.key} className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
                <div className="h-64 overflow-hidden rounded-3xl bg-sand">
                  <StepPhoto step={step} photo={company.journey[step.key]} />
                </div>
                <div>
                  <h3 className="h3">{step.title}</h3>
                  <p className="lead mt-2">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section id="journey" className="bg-cream">
      {/* the tall box gives us the scrolling distance; the inner stage stays pinned while we scroll through it */}
      <div ref={ref} className="relative" style={{ height: `${STEPS.length * 75 + 25}svh` }}>
        <div className="sticky top-0 flex h-svh items-center">
          <div className="wrap grid w-full items-center gap-6 pt-16 md:grid-cols-[1fr_1.1fr] md:gap-16">
            <div className="order-2 md:order-1">
              {heading}

              <div className="relative mt-6 h-36 sm:h-28">
                {STEPS.map((step, index) => (
                  <Layer key={step.key} index={index} p={p} kind="text">
                    <h3 className="flex items-center gap-2.5 font-display text-[1.45rem] font-medium text-charcoal">
                      <step.icon className="h-[18px] w-[18px] text-wood-500" aria-hidden="true" />
                      {step.title}
                    </h3>
                    <p className="lead mt-2 max-w-sm">{step.text}</p>
                  </Layer>
                ))}
              </div>

              <ol className="mt-8 hidden gap-5 md:flex" aria-label="Steps">
                {STEPS.map((step, index) => (
                  <li key={step.key} className="flex-1">
                    <div className="h-px w-full bg-charcoal/10">
                      <div className={`h-px bg-wood-500 transition-all duration-700 ${index <= active ? 'w-full' : 'w-0'}`} />
                    </div>
                    <p className={`mt-2 text-[11px] tracking-[0.14em] transition-colors duration-500 ${index === active ? 'text-charcoal' : 'text-faint'}`}>0{index + 1}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="order-1 md:order-2">
              <div className="relative h-[36svh] w-full overflow-hidden rounded-3xl bg-sand md:h-[64svh]">
                {STEPS.map((step, index) => (
                  <Layer key={step.key} index={index} p={p} kind="image">
                    <StepPhoto step={step} photo={company.journey[step.key]} />
                  </Layer>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}