import Gallery, { type Slot } from '../components/Gallery';
import { PhotoPlaceholder, TextPlaceholder } from '../components/ui/Placeholders';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import { company, type Person } from '../content/company';

const WORKPLACE_SLOTS: Slot[] = [
  { label: 'The workshop', file: 'workshop-1.jpg', className: 'col-span-6 row-span-2 md:col-span-4' },
  { label: 'The store', file: 'store-1.jpg', className: 'col-span-3 row-span-1 md:col-span-2' },
  { label: 'A showroom', file: 'showroom-1.jpg', className: 'col-span-3 row-span-1 md:col-span-2' },
  { label: 'Our team at work', file: 'team-1.jpg', className: 'col-span-3 row-span-2 md:col-span-3' },
  { label: 'A finished piece', file: 'piece-1.jpg', className: 'col-span-3 row-span-2 md:col-span-3' },
];


function LeaderCard({ person, index }: { person: Person; index: number }) {
  return (
    <Reveal delay={index * 0.08}>
      <article className="grid items-center gap-8 md:grid-cols-[320px_minmax(0,1fr)] md:gap-14 lg:gap-20">

        {/* Founder portrait */}
        <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-cream">
          {person.photo ? (
            <img
              src={person.photo.src}
              alt={person.photo.alt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <PhotoPlaceholder
              label={`Portrait of ${person.name}`}
              file={`leader-${index + 1}.jpg`}
            />
          )}
        </div>

        {/* Founder information */}
        <div className="py-6">
          <p className="eyebrow mb-5">The visionary</p>

          <h4 className="font-display text-4xl md:text-5xl text-charcoal">
            {person.name}
          </h4>

          <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.18em] text-wood-500">
            {person.role}
          </p>

          {person.bio && (
            <p className="lead mt-7 max-w-2xl text-[16px] leading-relaxed">
              {person.bio}
            </p>
          )}
        </div>

      </article>
    </Reveal>
  );
}


export default function About() {
  const { story, leaders, vision, values, approach, workplace } = company;

  return (
    <section id="about" className="section-y bg-white">
      <div className="wrap">
        {/* --------------------------------------------------------------- story */}
        <div className="grid items-start gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-16">
          <div>
            <SectionHeading
              eyebrow="About us"
              title={
                <>
                  The people and the story behind <span className="accent">Gorgeous Furniture.</span>
                </>
              }
            />
            <div className="mt-8 space-y-5">
              {story.paragraphs.length > 0 ? (
                story.paragraphs.map((paragraph, index) => (
                  <Reveal key={paragraph} delay={index * 0.06}>
                    <p className="lead">{paragraph}</p>
                  </Reveal>
                ))
              ) : (
                <Reveal>
                  <TextPlaceholder>Our story goes here: when the company began, who started it and why, and how it has grown. Add it in website/src/content/company.ts.</TextPlaceholder>
                </Reveal>
              )}
            </div>
          </div>

          <Reveal from="right" y={30}>
            <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-cream">
              {story.photo ? <img src={story.photo.src} alt={story.photo.alt} loading="lazy" className="h-full w-full object-cover" /> : <PhotoPlaceholder label="A photo of the company's story" file="story.jpg" />}
            </div>
          </Reveal>
        </div>

        {/* ---------------------------------------------------------- leadership */}
        <div className="mt-20 md:mt-28">
          <Reveal>
            <p className="eyebrow">Leadership</p>
            <h3 className="h2 mt-4 max-w-md">The people who lead the company.</h3>
          </Reveal>

          <div className="mt-10 space-y-12">
            {leaders.length > 0 ? (
              leaders.map((person, index) => <LeaderCard key={person.name} person={person} index={index} />)
            ) : (
              <>
                <LeaderCard person={{ name: 'Owner name', role: 'Role' }} index={0} />
                <div className="flex items-center sm:col-span-1 lg:col-span-2">
                  <TextPlaceholder>The owners and leaders go here, each with their real name, role, a photo and a short biography. Add them in website/src/content/company.ts.</TextPlaceholder>
                </div>
              </>
            )}
          </div>
        </div>

        {/* ------------------------------------------- vision, values, how we work */}
        <Reveal className="mt-20 md:mt-28">
          <div className="grid gap-10 rounded-3xl bg-cream p-8 md:grid-cols-3 md:gap-12 md:p-12">
            <div>
              <p className="eyebrow">Our vision</p>
              <div className="mt-5">{vision ? <p className="font-display text-[1.45rem] leading-snug text-charcoal">{vision}</p> : <TextPlaceholder>Our vision: where the company wants to go.</TextPlaceholder>}</div>
            </div>

            <div>
              <p className="eyebrow">Our values</p>
              <div className="mt-5">
                {values.length > 0 ? (
                  <ul className="space-y-4">
                    {values.map((value) => (
                      <li key={value.title}>
                        <p className="font-medium text-charcoal">{value.title}</p>
                        <p className="mt-0.5 text-[14px] leading-relaxed text-muted">{value.text}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <TextPlaceholder>Our values, each with a short explanation.</TextPlaceholder>
                )}
              </div>
            </div>

            <div>
              <p className="eyebrow">Our Services</p>
              <ul className="mt-5 space-y-4">
                {approach.map((item) => (
                  <li key={item.title}>
                    <p className="font-medium text-charcoal">{item.title}</p>
                    <p className="mt-0.5 text-[14px] leading-relaxed text-muted">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* ---------------------------------------------------------- photos */}
        {/* <div className="mt-20 md:mt-28">
          <Reveal>
            <p className="eyebrow">Inside the company</p>
            <h3 className="h2 mt-4 max-w-md">Our workshop, our store and our showrooms.</h3>
          </Reveal>
          <div className="mt-10">
            <Gallery photos={workplace} slots={WORKPLACE_SLOTS} />
          </div>
        </div> */}
      </div>
    </section>
  );
}
