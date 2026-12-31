import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, MapPin, Star } from 'lucide-react';
import { BUSINESS } from '../data/cafeData';

export function Hero() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <section id="top" className="relative overflow-x-clip bg-terrazzo-subtle text-espresso">
      {/* Subtle architectural arched ambient wash behind right photo stage (desktop only) */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute right-[4%] top-[14%] h-[680px] w-[44vw] max-w-[580px] rounded-t-full bg-gradient-to-b from-plaster/90 via-chalk/50 to-transparent border border-espresso/5"
      />

      <div className="relative mx-auto flex max-w-[1400px] flex-col justify-between px-6 pb-12 pt-28 md:px-10 lg:px-14 lg:pb-14 lg:pt-32">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT EDITORIAL COLUMN */}
          <div className="relative z-10 lg:col-span-6">
            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-espresso/15 bg-chalk/90 px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-espresso">
                <Star className="h-3.5 w-3.5 fill-brass text-brass" />
                <span>{BUSINESS.rating} Rated</span>
                <span className="opacity-65">· Est. 2021, Kolkata</span>
              </span>
              <Link
                to="/outlets"
                className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-cobalt hover:text-terracotta transition-colors"
              >
                7 Outlets Across Kolkata →
              </Link>
            </motion.div>

            <motion.h1
              initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[clamp(3rem,6vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.02em]"
            >
              Specialty coffee,
              <br />
              <em className="font-normal italic text-terracotta">poured slow</em>
              <br />
              across Kolkata.
            </motion.h1>

            <motion.p
              initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-[46ch] text-[0.98rem] leading-[1.7] text-crema"
            >
              Single-estate Indian Arabica, manual pour-overs, house-fermented Coffucha, freshly baked
              desserts, and unhurried spaces across seven neighbourhoods in the city.
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                to="/menu"
                className="group inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3.5 text-[0.74rem] font-medium uppercase tracking-[0.16em] text-chalk transition-all duration-300 hover:bg-terracotta"
              >
                Explore the Menu
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>

              <Link
                to="/outlets"
                className="inline-flex items-center gap-2 rounded-full border border-espresso/20 px-5 py-3.5 text-[0.74rem] font-medium uppercase tracking-[0.16em] text-espresso transition-colors duration-300 hover:border-cobalt hover:text-cobalt"
              >
                <MapPin className="h-3.5 w-3.5" />
                Find an Outlet
              </Link>
            </motion.div>

            {/* Quick factual bar */}
            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-espresso/15 pt-6">
              <div>
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-crema/70">Typical Hours</p>
                <p className="mt-1 text-[0.88rem] font-medium">Open Daily · Morning to Late Evening</p>
              </div>
              <div className="h-8 w-px bg-espresso/15 hidden sm:block" aria-hidden="true" />
              <div>
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-crema/70">Locations</p>
                <Link to="/outlets" className="mt-1 block text-[0.88rem] font-medium hover:text-terracotta">
                  7 Cafés &amp; Experience Centres
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT ARCHED EDITORIAL PHOTOGRAPH STAGE */}
          <div className="relative z-10 lg:col-span-6 flex flex-col items-center">
            <div className="relative w-full max-w-[490px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[260px] rounded-b-sm border border-espresso/10 shadow-[0_28px_70px_-24px_rgba(30,23,19,0.34)]">
                <img
                  src="/images/facade-tree.jpg"
                  alt="Craft Coffee Experience Centre white villa exterior in Kolkata"
                  className="h-full w-full object-cover object-[50%_38%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/25 via-transparent to-transparent"
                />
              </div>

              {/* Overlapping cobalt latte cup inset photo */}
              <motion.div
                initial={reducedMotion ? undefined : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="hidden sm:block absolute -left-10 bottom-10 w-36 md:w-44 overflow-hidden border-4 border-limewash shadow-2xl"
              >
                <img
                  src="/images/latte-cobalt.jpg"
                  alt="Specialty lattes poured in Craft Coffee signature cobalt-blue ceramic cups"
                  className="aspect-square w-full object-cover"
                />
              </motion.div>
            </div>

            <p className="mt-4 text-center font-mono text-[0.64rem] uppercase tracking-[0.2em] text-crema/75">
              Craft Coffee · Experience Centres &amp; Cafés · Kolkata
            </p>
          </div>
        </div>

        {/* Bottom hero bar */}
        <div className="mt-10 flex items-center justify-between">
          <div className="hidden sm:flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-crema/75">
            <MapPin className="h-3.5 w-3.5 text-terracotta" />
            <span>Experience Centres · Mall Counters · Neighbourhood Cafés</span>
          </div>

          <Link
            to="/story"
            className="ml-auto inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-espresso/75 transition-opacity hover:opacity-100"
          >
            Read our story
            <ArrowDown className="h-3.5 w-3.5 -rotate-90" />
          </Link>
        </div>
      </div>

      <div className="mosaic-rule" aria-hidden="true" />
    </section>
  );
}
