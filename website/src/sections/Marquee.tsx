import { useSite } from '../hooks/useSite';

/** A quiet line of the collections, sitting right at the top edge of the page content. */
export default function Marquee() {
  const { data } = useSite();
  const words = data.categories.map((category) => category.name);
  if (words.length === 0) return <div aria-hidden="true" className="h-4 rounded-t-[1.75rem] bg-ivory" />;
  const row = words.length < 6 ? [...words, ...words, ...words] : [...words, ...words];

  return (
    <div className="overflow-hidden rounded-t-[1.75rem] border-b border-charcoal/8 bg-ivory py-3.5" aria-hidden="true">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {row.map((word, index) => (
              <span key={`${word}-${index}`} className="flex items-center">
                <span className="px-7 text-[11px] font-medium uppercase tracking-[0.3em] text-faint">{word}</span>
                <span className="h-[3px] w-[3px] rounded-full bg-wood-300" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
