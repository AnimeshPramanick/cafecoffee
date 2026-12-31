import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mountain } from 'lucide-react';
import { ORIGINS } from '../data/cafeData';

gsap.registerPlugin(ScrollTrigger);

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeOrigin, setActiveOrigin] = useState(ORIGINS[0].id);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.story-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentEstate = ORIGINS.find((o) => o.id === activeOrigin) ?? ORIGINS[0];

  return (
    <section id="story" ref={sectionRef} className="relative bg-chalk py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Asymmetric real architectural photo stack */}
          <div className="story-reveal lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[540px]">
              <div className="overflow-hidden rounded-t-[260px] rounded-b-sm border border-espresso/10 shadow-[0_24px_60px_-24px_rgba(30,23,19,0.28)]">
                <img
                  src="/images/gate.jpg"
                  alt="White arched entrance gate draped in climbing greenery at Craft Coffee Kolkata"
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              {/* Inset overlapping real stoneware brunch detail (unique photo, never duplicated in hero or spaces) */}
              <div className="hidden sm:block absolute -bottom-8 -right-8 w-44 md:w-52 overflow-hidden border-4 border-chalk shadow-xl">
                <img
                  src="/images/brunch-flatlay.jpg"
                  alt="All-day breakfast plates served on matte slate-blue stoneware at Craft Coffee Kolkata"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-center"
                />
              </div>
              <div className="mt-5 flex items-center justify-between font-mono text-[0.66rem] uppercase tracking-[0.16em] text-crema/75">
                <span>Experience Centre Architecture</span>
                <span>Kolkata · Est. 2021</span>
              </div>
            </div>
          </div>

          {/* Editorial narrative */}
          <div className="lg:col-span-6">
            <p className="story-reveal font-mono text-[0.7rem] uppercase tracking-[0.22em] text-terracotta">
              Our Story · Est. 2021, Kolkata
            </p>
            <h2 className="story-reveal mt-4 font-serif text-[clamp(2.3rem,4.2vw,3.6rem)] font-medium leading-[1.06] text-espresso text-balance">
              Bringing third-wave coffee culture to a quiet{' '}
              <em className="italic text-cobalt">tea-loving city.</em>
            </h2>

            <div className="story-reveal mt-7 space-y-5 text-[0.98rem] leading-[1.78] text-crema max-w-[56ch]">
              <p>
                Founded in March 2021 by <strong className="font-semibold text-espresso">Abhinav Kumar</strong> and{' '}
                <strong className="font-semibold text-espresso">Dipraj Das</strong>, Craft Coffee began with a simple
                conviction: specialty coffee should feel warm, guided, and unhurried — never intimidating.
              </p>
              <p>
                From standalone Experience Centres in Ballygunge and Salt Lake to mall counters and
                neighbourhood cafés across the city, every Craft Coffee space shares the same core:
                direct-trade Indian beans roasted fresh, guided manual brewing, and thoughtfully paired food.
              </p>
            </div>

            {/* Interactive Single-Estate Origin Selector */}
            <div className="story-reveal mt-10 border-t border-espresso/12 pt-8">
              <div className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-espresso/65 mb-4">
                <Mountain className="h-3.5 w-3.5 text-botanical" />
                <span>Direct-Trade Indian Origins We Celebrate</span>
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Indian coffee origins">
                {ORIGINS.map((origin) => {
                  const selected = origin.id === activeOrigin;
                  return (
                    <button
                      key={origin.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveOrigin(origin.id)}
                      className={`rounded-full px-4 py-2 text-[0.76rem] font-medium transition-all duration-300 ${
                        selected
                          ? 'bg-cobalt text-chalk'
                          : 'border border-espresso/15 bg-limewash/70 text-espresso/80 hover:border-cobalt/50'
                      }`}
                    >
                      {origin.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 border border-espresso/10 bg-limewash/65 p-5">
                <div>
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-crema/70">Region</p>
                  <p className="mt-1 text-[0.88rem] font-medium text-espresso">{currentEstate.region}</p>
                </div>
                <div>
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-crema/70">Elevation</p>
                  <p className="mt-1 font-mono text-[0.88rem] font-medium text-terracotta">{currentEstate.altitude}</p>
                </div>
                <div>
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-crema/70">Cup Profile</p>
                  <p className="mt-1 text-[0.88rem] text-espresso">{currentEstate.notes}</p>
                </div>
              </div>
              <p className="mt-2.5 text-[0.74rem] text-crema/75">
                Seasonal highlight: <span className="font-medium text-espresso">{currentEstate.highlight}</span> ·
                Estate rotations vary by outlet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
