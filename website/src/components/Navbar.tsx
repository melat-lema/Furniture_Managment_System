import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSite } from '../hooks/useSite';
import { telHref } from '../lib/format';
import { LinkButton } from './ui/Button';

const LINKS = [
  { id: 'collections', label: 'Collections' },
  { id: 'journey', label: 'Our journey' },
  { id: 'about', label: 'About us' },
  { id: 'showrooms', label: 'Showrooms' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const { phone } = useSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState('');

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  // the bar hides while you scroll down and returns when you scroll up
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);
    setHidden(latest > 320 && latest > previous && !open);
  });

  // mark the link of the section being read
  useEffect(() => {
    const sections = [...LINKS.map((link) => link.id), 'events']
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id === 'events' ? 'about' : entry.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: hidden ? -80 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${scrolled || open ? 'bg-ivory/85 shadow-[0_1px_0_rgb(43_39_36/0.06)] backdrop-blur-md' : ''}`}
      >
        <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
          <a href="#top" className="flex items-center gap-3" aria-label="Gorgeous Furniture, back to the top" onClick={() => setOpen(false)}>
            <img src="/logo.png" alt="" className="h-9 w-9 object-contain" />
            <span className="font-display text-[1.35rem] font-medium tracking-wide text-charcoal">Gorgeous Furniture</span>
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className={`relative py-2 text-[13px] font-medium tracking-wide transition-colors hover:text-charcoal ${active === link.id ? 'text-charcoal' : 'text-muted'}`}>
                  {link.label}
                  {active === link.id && <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-px bg-wood-500" />}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            {phone && (
              <a href={telHref(phone)} className="hidden items-center gap-2 text-[13px] font-medium text-muted transition hover:text-charcoal xl:inline-flex">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {phone}
              </a>
            )}
            <LinkButton href="#showrooms" className="px-5! py-2.5! max-sm:hidden">
              Visit a showroom
            </LinkButton>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition hover:border-charcoal lg:hidden"
            >
              {open ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </nav>
        <motion.div style={{ scaleX: progress }} className="h-px origin-left bg-wood-400/70" />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-ivory px-8 lg:hidden"
          >
            <ul className="space-y-1">
              {LINKS.map((link, index) => (
                <motion.li key={link.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 + index * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                  <a href={`#${link.id}`} onClick={() => setOpen(false)} className="block py-2 font-display text-4xl font-normal text-charcoal transition hover:text-wood-500">
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            {phone && (
              <a href={telHref(phone)} className="mt-10 inline-flex items-center gap-3 text-base text-wood-600">
                <Phone className="h-4 w-4" aria-hidden="true" /> {phone}
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
