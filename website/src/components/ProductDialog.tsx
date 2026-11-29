import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useSite } from '../hooks/useSite';
import { openChat } from '../lib/bus';
import { formatPrice } from '../lib/format';
import type { ProductCard } from '../lib/types';
import { LinkButton } from './ui/Button';
import Crown from './ui/Crown';

/** The pop-up with the details of one piece. It opens when any part of the page asks for a product. */
export default function ProductDialog() {
  const { whatsapp } = useSite();
  const [product, setProduct] = useState<ProductCard | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onOpen = (event: Event) => setProduct((event as CustomEvent<ProductCard>).detail);
    window.addEventListener('gf:product', onOpen);
    return () => window.removeEventListener('gf:product', onOpen);
  }, []);

  useEffect(() => {
    if (!product) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setProduct(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [product]);

  const price = product ? formatPrice(product.price) : null;
  const facts = product
    ? [
        { label: 'Material', value: product.material },
        { label: 'Size', value: product.dimensions },
      ].filter((fact): fact is { label: string; value: string } => Boolean(fact.value))
    : [];

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-charcoal/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setProduct(null)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.99 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative grid max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl md:grid-cols-2"
          >
            <button
              ref={closeButton}
              type="button"
              onClick={() => setProduct(null)}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-charcoal shadow transition hover:bg-cream"
            >
              <X className="h-[18px] w-[18px]" />
            </button>

            <div className="relative aspect-square bg-cream md:aspect-auto md:min-h-[28rem]">
              {product.imageUrl ? (
                <img src={product.imageUrl} alt={product.name} className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(70%_60%_at_50%_40%,#faf6ee,#efe7d9)]">
                  <Crown className="h-14 w-14 text-wood-300" />
                </div>
              )}
            </div>

            <div className="flex flex-col p-7 sm:p-9">
              <p className="eyebrow">{product.category}</p>
              <h3 className="mt-4 font-display text-[2rem] font-normal leading-tight text-charcoal">{product.name}</h3>
              {price && <p className="mt-3 text-lg text-wood-600">{price}</p>}
              {product.description && <p className="lead mt-5">{product.description}</p>}

              {facts.length > 0 && (
                <dl className="mt-6 divide-y divide-charcoal/8 border-y border-charcoal/8">
                  {facts.map((fact) => (
                    <div key={fact.label} className="flex justify-between gap-6 py-3 text-sm">
                      <dt className="text-faint">{fact.label}</dt>
                      <dd className="text-right text-charcoal">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
                <LinkButton href="#showrooms" onClick={() => setProduct(null)} className="flex-1">
                  See it in a showroom
                </LinkButton>
                {whatsapp ? (
                  <LinkButton
                    variant="outline"
                    className="flex-1"
                    href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hello Gorgeous Furniture, I am interested in the ${product.name}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
                  >
                    Ask on WhatsApp
                  </LinkButton>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      const name = product.name;
                      setProduct(null);
                      openChat(`Tell me about the ${name}`);
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-charcoal/20 px-6 py-3 text-[13px] font-medium tracking-wide text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Ask our assistant
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
