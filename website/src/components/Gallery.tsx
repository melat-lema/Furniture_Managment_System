import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import type { Photo } from '../content/company';
import { PhotoPlaceholder } from './ui/Placeholders';
import Reveal from './ui/Reveal';

export interface Slot {
  /** what the missing photo should show, for the placeholder */
  label: string;
  /** the file name to add in public/about */
  file: string;
  /** the shape and size of this tile in the grid */
  className: string;
}

interface GalleryProps {
  photos: Photo[];
  slots: Slot[];
}

/** A tidy mosaic. Real photos fill the tiles in order; any tile without a photo shows a placeholder. Click a real photo to see it larger. */
export default function Gallery({ photos, slots }: GalleryProps) {
  const [open, setOpen] = useState<number | null>(null);
  const shown = photos.slice(0, slots.length);

  const step = useCallback(
    (direction: 1 | -1) => setOpen((current) => (current === null || shown.length === 0 ? null : (current + direction + shown.length) % shown.length)),
    [shown.length],
  );

  useEffect(() => {
    if (open === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(null);
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, step]);

  const current = open !== null ? shown[open] : undefined;

  return (
    <>
      <ul className="grid auto-rows-[7rem] grid-cols-6 gap-3 sm:auto-rows-[9.5rem] sm:gap-4 md:auto-rows-[11rem]">
        {slots.map((slot, index) => {
          const photo = shown[index];
          return (
            <li key={slot.file} className={slot.className}>
              <Reveal delay={(index % 3) * 0.07} y={18} className="h-full">
                {photo ? (
                  <button type="button" onClick={() => setOpen(index)} className="group relative block h-full w-full overflow-hidden rounded-2xl bg-cream" aria-label={`Enlarge: ${photo.alt}`}>
                    <img src={photo.src} alt={photo.alt} loading="lazy" className="h-full w-full object-cover transition duration-[1200ms] ease-out group-hover:scale-[1.04]" />
                    {photo.caption && (
                      <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/55 to-transparent px-4 pb-3 pt-10 text-left text-[12px] text-white opacity-0 transition duration-500 group-hover:opacity-100">{photo.caption}</span>
                    )}
                  </button>
                ) : (
                  <PhotoPlaceholder label={slot.label} file={slot.file} className="rounded-2xl" />
                )}
              </Reveal>
            </li>
          );
        })}
      </ul>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/90 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.figure
              key={current.src}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="max-h-full max-w-5xl"
              onClick={(event) => event.stopPropagation()}
            >
              <img src={current.src} alt={current.alt} className="max-h-[80svh] w-auto rounded-xl object-contain" />
              {current.caption && <figcaption className="mt-3 text-center text-sm text-white/80">{current.caption}</figcaption>}
            </motion.figure>

            <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20">
              <X className="h-5 w-5" />
            </button>
            {shown.length > 1 && (
              <>
                <button type="button" onClick={(event) => { event.stopPropagation(); step(-1); }} aria-label="Previous photo" className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-6">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button type="button" onClick={(event) => { event.stopPropagation(); step(1); }} aria-label="Next photo" className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
