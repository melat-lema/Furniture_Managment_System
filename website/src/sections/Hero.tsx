import { motion, useReducedMotion } from 'framer-motion';
import { lazy, Suspense, useState } from 'react';
import { LinkButton } from '../components/ui/Button';

// the 3D scene (and the whole three.js library) loads after the page is already visible
const HeroScene = lazy(() => import('../components/HeroScene'));

/**
 * The first screen. It is "pinned": it stays in place while the rest of the page slides up over it.
 */
export default function Hero() {
  const reduce = useReducedMotion();
  const [sceneReady, setSceneReady] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);

  return (
    <section id="top" className="sticky top-0 isolate h-svh min-h-[34rem] overflow-hidden bg-cream">
      {/* a warm, quiet light behind the chair */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[radial-gradient(70%_80%_at_72%_55%,#fbf8f2_0%,#f3eee6_55%,#ece4d6_100%)]" />

      {!sceneFailed && (
        <motion.div aria-hidden="true" className="absolute inset-0 -z-10" initial={{ opacity: 0 }} animate={{ opacity: sceneReady ? 1 : 0 }} transition={{ duration: 1.6, ease: 'easeOut' }}>
          <Suspense fallback={null}>
            <HeroScene onReady={() => setSceneReady(true)} onFail={() => setSceneFailed(true)} />
          </Suspense>
        </motion.div>
      )}

      {sceneFailed && (
        <div aria-hidden="true" className="absolute inset-0 -z-10 flex items-end justify-center pb-24 md:items-center md:justify-end md:pb-0 md:pr-[14%]">
          <img src="/gf-mark.png" alt="" className="h-36 w-auto opacity-60 md:h-56" />
        </div>
      )}

      <div className="wrap relative flex h-full flex-col justify-start pt-28 md:justify-center md:pt-12">
        <div className="max-w-md">
          <motion.p initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.9 }} className="eyebrow">
            Gorgeous Furniture
          </motion.p>

          <h1 className="mt-5 font-display text-[clamp(2.25rem,4.6vw,3.9rem)] font-normal leading-[1.08] tracking-tight text-charcoal">
            {['Where every home', 'finds its throne.'].map((line, index) => (
              <span key={line} className="block overflow-hidden pb-[0.1em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.45 + index * 0.15, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  {index === 1 ? (
                    <>
                      finds its <span className="accent">throne.</span>
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95, duration: 0.9 }} className="lead mt-6 max-w-sm">
            Made in our own workshop and shown in our showrooms. Come and see the pieces in person.
          </motion.p>

          <motion.div initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9 }} className="mt-9 flex flex-wrap gap-3">
            <LinkButton href="#collections">Explore the collections</LinkButton>
            <LinkButton href="#showrooms" variant="outline">
              Find a showroom
            </LinkButton>
          </motion.div>
        </div>
      </div>

      <a href="#collections" aria-label="Scroll down" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-medium uppercase tracking-[0.3em] text-faint transition hover:text-charcoal md:flex">
        Scroll
        <span className="h-8 w-px bg-linear-to-b from-wood-400 to-transparent" />
      </a>
    </section>
  );
}
