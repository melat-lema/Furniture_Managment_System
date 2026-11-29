import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import type { PointerEvent } from 'react';
import { openProduct } from '../lib/bus';
import { formatPrice } from '../lib/format';
import type { ProductCard } from '../lib/types';
import Crown from './ui/Crown';

/** One piece in the grid. On a computer it leans very slightly toward the cursor. */
export default function ProductTile({ product, index = 0 }: { product: ProductCard; index?: number }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [3, -3]), { stiffness: 200, damping: 24 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-3, 3]), { stiffness: 200, damping: 24 });
  const price = formatPrice(product.price);

  const onMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (reduce || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left) / box.width - 0.5);
    y.set((event.clientY - box.top) / box.height - 0.5);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, delay: (index % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.button
        type="button"
        onClick={() => openProduct(product)}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
        className="group block w-full text-left"
        aria-label={`View ${product.name}`}
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-cream">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} loading="lazy" className="h-full w-full object-cover transition duration-[1100ms] ease-out group-hover:scale-[1.04]" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(70%_60%_at_50%_40%,#faf6ee,#efe7d9)]">
              <Crown className="h-9 w-9 text-wood-300" />
            </div>
          )}
          <span className="absolute left-3 top-3 rounded-full bg-white/85 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-wood-600 backdrop-blur">{product.category}</span>
        </div>
        <div className="mt-3.5 flex items-baseline justify-between gap-3 px-0.5">
          <h3 className="text-[15px] font-medium leading-snug text-charcoal">{product.name}</h3>
          {price && <p className="shrink-0 text-[13px] text-muted">{price}</p>}
        </div>
      </motion.button>
    </motion.li>
  );
}
