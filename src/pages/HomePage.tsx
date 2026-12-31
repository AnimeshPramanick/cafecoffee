import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Coffee, MapPin, Star } from 'lucide-react';
import { Hero } from '../components/Hero';
import { BUSINESS, OUTLETS, REVIEWS } from '../data/cafeData';

const QUICK_ROUTES = [
  {
    to: '/story',
    eyebrow: '01 · Our Craft',
    title: 'Direct-trade Indian roasting since 2021.',
    description:
      'Discover how Abhinav Kumar and Dipraj Das built a community around traceable estates — Nandipura, Salawara, Ratnagiri, and Koraput.',
    cta: 'Read Our Story',
    image: '/images/gate.jpg',
    alt: 'White arched entrance gate draped in greenery',
  },
  {
    to: '/menu',
    eyebrow: '02 · Menu Monograph',
    title: 'Pour-overs, Coffucha & all-day plates.',
    description:
      'Explore manual brews, signature cold coffee kombucha, thin-crust pesto pizzas, comfort mains, and house-baked cheesecakes.',
    cta: 'Explore the Menu',
    image: '/images/brunch-flatlay.jpg',
    alt: 'All-day breakfast plates served on slate-blue stoneware',
  },
  {
    to: '/outlets',
    eyebrow: '03 · 7 Outlets',
    title: 'Cafés & terraces across Kolkata.',
    description:
      'Find us in Ballygunge Park, Salt Lake Sector 3, Quest Mall, City Centre 1, Sector V, City Centre 2, and Purna Das Road.',
    cta: 'Find an Outlet',
    image: '/images/terrace.jpg',
    alt: 'Rooftop terrace under a slatted bamboo pergola with wicker seating',
  },
];

const BRAND_FIGURES = [
  { value: '2021', label: 'Founded in Kolkata' },
  { value: '7', label: 'Outlets Across the City' },
  { value: '4+', label: 'Indian Coffee Estates' },
  { value: '4.5★', label: 'Sampled Google Rating' },
];

const HOME_MENU_PREVIEW = [
  {
    category: 'Manual Bar',
    name: 'Pour-Over (Single Estate)',
    description: 'Hand-poured extraction highlighting floral, citrus, and stone-fruit notes from rotating micro-lots.',
  },
  {
    category: 'Signature Cold',
    name: 'Coffucha — Mango Chilli',
    description: 'Bright tropical mango paired with gentle chilli warmth over fizzy house-fermented coffee.',
  },
  {
    category: 'Espresso & Sweet',
    name: 'Saffron Affogato',
    description: 'Fresh double espresso poured over saffron-infused gelato — a Kolkata favourite.',
  },
  {
    category: 'Pizza & Pasta',
    name: 'Pesto Chicken Pizza',
    description: 'Thin hand-stretched crust topped with vibrant basil pesto, tender chicken, and mozzarella.',
  },
  {
    category: 'All-Day Mains',
    name: 'Chicken Steak in Red Wine Jus',
    description: 'Herb-rubbed chicken steak glazed in aromatic red wine jus, served with fragrant herb rice.',
  },
  {
    category: 'Bakery',
    name: 'Biscoff Cheesecake',
    description: 'Velvety baked cheesecake finished with caramelized spiced biscuit spread and crisp crumble.',
  },
];

export function HomePage() {
  const sampleQuote = REVIEWS[1];

  return (
    <>
      <Hero />

      {/* Editorial 3-pillar route gateway */}
      <section className="bg-chalk py-20 md:py-24">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-espresso/12 pb-8">
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-terracotta">
                Explore Craft Coffee
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-medium leading-[1.06] text-espresso">
                More than a cup — <em className="italic text-cobalt">a complete experience.</em>
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-cobalt hover:text-terracotta transition-colors"
            >
              View Photo Gallery
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {QUICK_ROUTES.map((card) => (
              <Link
                key={card.to}
                to={card.to}
                className="group flex flex-col border border-espresso/10 bg-limewash/55 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/40 hover:bg-chalk"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-plaster">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-terracotta">
                      {card.eyebrow}
                    </p>
                    <h3 className="mt-3 font-serif text-[1.6rem] font-medium leading-tight text-espresso">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-[0.88rem] leading-[1.68] text-crema">{card.description}</p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-cobalt group-hover:text-terracotta transition-colors">
                    {card.cta}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Roastery & Brand Snapshot Band */}
      <section className="bg-plaster/65 border-t border-espresso/10 py-16 md:py-20">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-espresso/10 bg-chalk">
                <img
                  src="/images/interior-retail.jpg"
                  alt="Craft Coffee espresso bar with speckled terrazzo floor and single-estate coffee retail shelves"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-terracotta">
                From Farm to Cup
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.08] text-espresso">
                Micro-roasted in small batches, <em className="italic text-cobalt">paired with care.</em>
              </h2>
              <p className="mt-4 max-w-[52ch] text-[0.94rem] leading-[1.72] text-crema">
                From Chandragiri Arabica grown at 2,200 ft to house-fermented Coffucha and fresh daily bakes,
                every Craft Coffee counter across Kolkata keeps specialty coffee approachable and warm.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-espresso/12 pt-6 sm:grid-cols-4">
                {BRAND_FIGURES.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-serif text-[2.1rem] font-medium leading-none text-espresso">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-crema/80">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Menu Preview on Home Page */}
      <section className="bg-terrazzo-subtle border-t border-espresso/10 py-20 md:py-24">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-terracotta">
                From the Menu
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2.1rem,3.8vw,3.3rem)] font-medium leading-[1.06] text-espresso">
                Guest favourites, <em className="italic text-cobalt">poured daily.</em>
              </h2>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-3 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-chalk transition-colors hover:bg-terracotta"
            >
              View Full Menu
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="border border-espresso/12 bg-chalk shadow-[0_24px_70px_-36px_rgba(30,23,19,0.2)]">
            <div className="mosaic-rule-subtle" aria-hidden="true" />
            <ul className="grid grid-cols-1 gap-x-12 gap-y-8 p-7 sm:p-10 md:grid-cols-2 lg:grid-cols-3">
              {HOME_MENU_PREVIEW.map((item) => (
                <li key={item.name} className="border-b border-espresso/10 pb-6 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-terracotta">
                      {item.category}
                    </span>
                    <h3 className="mt-1.5 font-serif text-[1.42rem] font-medium leading-snug text-espresso">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-[0.86rem] leading-[1.66] text-crema">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Dark snapshot strip: Voices & Outlets invitation */}
      <section className="dark-section bg-espresso text-chalk py-20 md:py-24">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-brass mb-4">
              <Star className="h-4 w-4 fill-brass" />
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em]">
                {BUSINESS.rating} Google Rating · Guest Voices
              </span>
            </div>
            <blockquote className="font-serif text-[clamp(1.6rem,2.8vw,2.3rem)] leading-[1.35] text-chalk">
              “{sampleQuote.quote}”
            </blockquote>
            <p className="mt-4 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-chalk/65">
              {sampleQuote.author} · {sampleQuote.badge}
            </p>
            <Link
              to="/reviews"
              className="mt-6 inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-brass hover:text-chalk transition-colors"
            >
              Read More Guest Reviews
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-5 border border-chalk/15 bg-espressoSoft p-8">
            <div className="flex items-center gap-2 text-brass mb-3">
              <Coffee className="h-4 w-4" />
              <span className="font-mono text-[0.66rem] uppercase tracking-[0.18em]">
                Across Kolkata
              </span>
            </div>
            <h3 className="font-serif text-[1.9rem] leading-tight text-chalk">
              {OUTLETS.length} locations across the city.
            </h3>
            <p className="mt-3 text-[0.9rem] leading-[1.68] text-chalk/75">
              Ballygunge Park · Salt Lake Sector 3 · Quest Mall · City Centre 1 · Sector V · City Centre 2 ·
              Purna Das Road.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/outlets"
                className="inline-flex items-center gap-2 rounded-full bg-brass px-5 py-3 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-espresso transition-colors hover:bg-chalk"
              >
                <MapPin className="h-3.5 w-3.5" />
                Find an Outlet
              </Link>
              <a
                href={BUSINESS.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-chalk/25 px-5 py-3 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-chalk transition-colors hover:border-brass hover:text-brass"
              >
                Shop Beans
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
