import { ArrowUpRight, MapPin, ShoppingBag } from 'lucide-react';
import { BUSINESS, OUTLETS } from '../data/cafeData';

export function OutletsSection() {
  return (
    <section id="outlets" className="relative bg-chalk py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        {/* Equal 4x2 sealed grid: 7 Kolkata outlets + Official Online Bean Store */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {OUTLETS.map((outlet) => (
            <article
              key={outlet.id}
              className="flex flex-col justify-between border border-espresso/12 bg-limewash/55 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/45 hover:bg-chalk"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full border border-espresso/15 bg-chalk text-cobalt">
                    {outlet.format}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-[1.52rem] font-medium leading-tight text-espresso">
                  {outlet.name}
                </h3>
                <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-terracotta">
                  {outlet.area}
                </p>

                <p className="mt-3 flex items-start gap-2 text-[0.82rem] leading-[1.6] text-espresso/80">
                  <MapPin className="mt-1 h-3.5 w-3.5 shrink-0 text-terracotta" />
                  <span>{outlet.address}</span>
                </p>

                <p className="mt-2.5 text-[0.8rem] leading-[1.62] text-crema">{outlet.note}</p>
              </div>

              <div className="mt-5 border-t border-espresso/10 pt-4">
                <a
                  href={outlet.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-cobalt transition-colors hover:text-terracotta"
                >
                  Google Maps Directions
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}

          {/* 8th balanced card: Official Online Roastery Store */}
          <article className="flex flex-col justify-between border border-espresso/15 bg-espresso p-6 text-chalk transition-all duration-300 hover:-translate-y-1">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full border border-brass/40 text-brass">
                  Online Store
                </span>
                <ShoppingBag className="h-4 w-4 text-brass" />
              </div>

              <h3 className="mt-4 font-serif text-[1.52rem] font-medium leading-tight text-chalk">
                Brew at Home
              </h3>
              <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-brass">
                India-wide Delivery
              </p>

              <p className="mt-3 text-[0.82rem] leading-[1.65] text-chalk/78">
                Order single-estate roasted coffee beans, cold brew packs, and manual brewing equipment directly
                from Craft Coffee’s online box store.
              </p>
            </div>

            <div className="mt-5 border-t border-chalk/15 pt-4">
              <a
                href={BUSINESS.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-brass transition-colors hover:text-chalk"
              >
                Visit craftcoffeebox.in
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
