import { motion } from 'framer-motion';
import { ArrowUpRight, RefreshCw, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import ProductTile from '../components/ProductTile';
import { Button } from '../components/ui/Button';
import Crown from '../components/ui/Crown';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import { useDebounced } from '../hooks/useDebounced';
import { useSite } from '../hooks/useSite';
import { publicApi } from '../lib/api';
import { demoProducts } from '../lib/fallback';
import type { ProductCard } from '../lib/types';

const PAGE_SIZE = 8;
type Sort = 'new' | 'price_asc' | 'price_desc';

/** One quiet picture tile per collection. Choosing one filters the pieces below. */
function CategoryTiles({ onPick }: { onPick: (id: string) => void }) {
  const { data } = useSite();
  if (data.categories.length === 0) return null;

  return (
    <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-5">
      {data.categories.slice(0, 6).map((category, index) => (
        <li key={category.id}>
          <Reveal delay={(index % 3) * 0.07}>
            <button type="button" onClick={() => onPick(category.id)} className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-cream text-left sm:aspect-[5/4] lg:aspect-[4/5]">
              {category.imageUrl ? (
                <img src={category.imageUrl} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-[1400ms] ease-out group-hover:scale-[1.04]" />
              ) : (
                <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_70%_20%,#faf6ee,#ece3d3)]">
                  <Crown className="absolute right-5 top-5 h-8 w-8 text-wood-300" />
                </div>
              )}
              <div className="absolute inset-0 bg-linear-to-t from-charcoal/55 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                <div>
                  <h3 className="font-display text-[1.6rem] font-normal leading-none text-white">{category.name}</h3>
                  <p className="mt-1.5 text-[11px] uppercase tracking-[0.18em] text-white/80">
                    {category.count} piece{category.count === 1 ? '' : 's'}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/90 text-charcoal transition duration-300 group-hover:bg-white">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

function Skeletons() {
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4" aria-busy="true" aria-label="Loading pieces">
      {Array.from({ length: 4 }, (_, index) => (
        <li key={index}>
          <div className="aspect-[4/5] animate-pulse rounded-2xl bg-cream" />
          <div className="mt-3.5 h-4 w-2/3 animate-pulse rounded bg-cream" />
        </li>
      ))}
    </ul>
  );
}

export default function Collections() {
  const { data, isDemo, loading } = useSite();
  const [category, setCategory] = useState('');
  const [searchText, setSearchText] = useState('');
  const search = useDebounced(searchText);
  const [sort, setSort] = useState<Sort>('new');
  const [page, setPage] = useState(1);
  const [reload, setReload] = useState(0);
  const [items, setItems] = useState<ProductCard[]>([]);
  const [total, setTotal] = useState(0);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    if (loading) return; // wait until we know if the real catalog is reachable
    let cancelled = false;
    if (page === 1) setState('loading');

    const run = async () => {
      try {
        const result = isDemo
          ? demoProducts(category, search, page, PAGE_SIZE)
          : await publicApi.products({ category: category || undefined, search: search || undefined, sort, page, pageSize: PAGE_SIZE });
        if (cancelled) return;
        setItems((previous) => (page === 1 ? result.items : [...previous, ...result.items]));
        setTotal(result.total);
        setState('ready');
      } catch {
        if (!cancelled) setState('error');
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [loading, isDemo, category, search, sort, page, reload]);

  const choose = (id: string) => {
    setCategory(id);
    setPage(1);
  };
  const pickFromTile = (id: string) => {
    choose(id);
    document.getElementById('all-pieces')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const chips = [{ id: '', name: 'All' }, ...data.categories.map((item) => ({ id: item.id, name: item.name }))];
  const filtered = category !== '' || search !== '';
  const field =
    'rounded-full border border-charcoal/12 bg-white text-base text-charcoal outline-none transition placeholder:text-faint focus:border-wood-500 sm:text-[13px]';

  return (
    <section id="collections" className="section-y bg-white">
      <div className="wrap">
        <SectionHeading
          eyebrow="Collections"
          title={
            <>
              Pieces for every <span className="accent">room.</span>
            </>
          }
          text="Choose a collection, then take a closer look at the pieces. You are welcome to sit in them at one of our showrooms."
        />

        <CategoryTiles onPick={pickFromTile} />

        <div id="all-pieces" className="mt-16 scroll-mt-24 md:mt-20">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div role="tablist" aria-label="Collections" className="flex flex-wrap gap-2">
              {chips.map((chip) => (
                <button
                  key={chip.id || 'all'}
                  type="button"
                  role="tab"
                  aria-selected={category === chip.id}
                  onClick={() => choose(chip.id)}
                  className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${category === chip.id ? 'text-white' : 'text-muted hover:text-charcoal'}`}
                >
                  {category === chip.id && <motion.span layoutId="chip-active" className="absolute inset-0 rounded-full bg-charcoal" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                  <span className="relative">{chip.name}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <label className="relative">
                <span className="sr-only">Search pieces</span>
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" aria-hidden="true" />
                <input
                  type="search"
                  value={searchText}
                  onChange={(event) => {
                    setSearchText(event.target.value);
                    setPage(1);
                  }}
                  placeholder="Search pieces"
                  className={`${field} w-full py-2.5 pl-10 pr-4 sm:w-56`}
                />
              </label>
              {data.showPrices && (
                <label>
                  <span className="sr-only">Sort pieces</span>
                  <select
                    value={sort}
                    onChange={(event) => {
                      setSort(event.target.value as Sort);
                      setPage(1);
                    }}
                    className={`${field} px-4 py-2.5`}
                  >
                    <option value="new">Newest first</option>
                    <option value="price_asc">Price: low to high</option>
                    <option value="price_desc">Price: high to low</option>
                  </select>
                </label>
              )}
            </div>
          </div>

          {import.meta.env.DEV && isDemo && !loading && (
            <p className="mt-5 rounded-xl border border-dashed border-wood-300 bg-cream px-4 py-2.5 text-xs text-wood-600">
              Showing sample pieces because the backend could not be reached. Start the backend and switch on "Show on website" for your products to see the real catalog.
            </p>
          )}

          <div className="mt-10" aria-live="polite">
            {state === 'loading' ? (
              <Skeletons />
            ) : state === 'error' ? (
              <div role="alert" className="flex flex-col items-center gap-4 rounded-2xl bg-cream px-6 py-14 text-center">
                <p className="max-w-sm text-muted">We could not load the pieces right now. Please check your connection and try again.</p>
                <Button variant="outline" icon={<RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />} onClick={() => setReload((value) => value + 1)}>
                  Try again
                </Button>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-col items-center gap-4 rounded-2xl bg-cream px-6 py-14 text-center">
                <Crown className="h-6 w-6 text-wood-300" />
                <p className="max-w-sm text-muted">{filtered ? 'No pieces match your search.' : 'New pieces are on their way. Please visit a showroom to see our latest work.'}</p>
                {filtered && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setCategory('');
                      setSearchText('');
                      setPage(1);
                    }}
                  >
                    Clear the search
                  </Button>
                )}
              </div>
            ) : (
              <>
                <ul key={`${category}-${search}-${sort}`} className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
                  {items.map((product, index) => (
                    <ProductTile key={product.id} product={product} index={index} />
                  ))}
                </ul>
                {items.length < total && (
                  <div className="mt-12 flex justify-center">
                    <Button variant="outline" onClick={() => setPage((value) => value + 1)}>
                      Show more pieces
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
