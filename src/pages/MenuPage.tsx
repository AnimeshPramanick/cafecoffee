import { ArrowUpRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MenuSection } from '../components/MenuSection';
import { NextChapter } from '../components/NextChapter';
import { BUSINESS } from '../data/cafeData';

const PAIRINGS = [
  {
    number: '01',
    duo: 'Single-Estate Pour-Over + Classic Cheesecake',
    note: 'Crisp citrus acidity lifts the velvety baked cheesecake without overpowering its buttery crust.',
  },
  {
    number: '02',
    duo: 'Coffucha Mango Chilli + Pesto Chicken Pizza',
    note: 'Bright effervescent tang cuts neatly through basil pesto, roasted garlic, and melted mozzarella.',
  },
  {
    number: '03',
    duo: 'Saffron Affogato + Chocolate Orange Dense Slice',
    note: 'An unhurried evening pairing marrying bittersweet cocoa ganache, orange peel, and warm espresso.',
  },
];

export function MenuPage() {
  return (
    <>
      <PageHeader
        eyebrow="Menu Monograph · Kolkata"
        title="Manual brews,"
        accent="Coffucha & bakes."
        subtitle="Single-estate pour-overs, cold coffee kombucha, thin-crust pizzas, all-day continental plates, and desserts baked in-house to pair cleanly with every roast."
      />

      {/* Visual Food & Coffee Strip */}
      <section className="bg-chalk border-b border-espresso/10 py-10 md:py-12">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              src: '/images/latte-cobalt.jpg',
              alt: 'Specialty lattes in cobalt-blue ceramic cups',
              caption: 'Signature Espresso & Micro-Foam',
            },
            {
              src: '/images/brunch-flatlay.jpg',
              alt: 'All-day breakfast plates on slate-blue and terracotta stoneware',
              caption: 'All-Day Plates & Brunch',
            },
            {
              src: '/images/interior-retail.jpg',
              alt: 'Espresso bar counter with pastry showcase and retail coffee shelves',
              caption: 'Manual Brew Bar & Retail Beans',
            },
          ].map((photo) => (
            <figure key={photo.src} className="overflow-hidden border border-espresso/10 bg-plaster">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
              <figcaption className="bg-chalk px-4 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-crema">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <MenuSection />

      {/* Signature Pairings Guide */}
      <section className="dark-section bg-espresso text-chalk py-16 md:py-24">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between border-b border-chalk/15 pb-8">
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-brass">
                Barista Notes
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium">
                Favourite <em className="italic text-brass">coffee &amp; plate pairings.</em>
              </h2>
            </div>
            <a
              href={BUSINESS.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-brass hover:text-chalk transition-colors"
            >
              Brew at Home · craftcoffeebox.in
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PAIRINGS.map((p) => (
              <div key={p.number} className="border border-chalk/15 bg-espressoSoft p-7">
                <span className="font-mono text-[0.7rem] tracking-[0.16em] text-brass">{p.number}</span>
                <h3 className="mt-3 font-serif text-[1.5rem] leading-snug text-chalk">{p.duo}</h3>
                <p className="mt-3 text-[0.88rem] leading-[1.68] text-chalk/75">{p.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NextChapter
        title="See real photographs from our Kolkata spaces"
        linkLabel="Open Gallery"
        to="/gallery"
      />
    </>
  );
}
