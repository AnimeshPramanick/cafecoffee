import { PageHeader } from '../components/PageHeader';
import { StorySection } from '../components/StorySection';
import { PillarsSection } from '../components/PillarsSection';
import { NextChapter } from '../components/NextChapter';

const MILESTONES = [
  {
    year: '2021',
    title: 'First Specialty Pour',
    detail:
      'Abhinav Kumar and Dipraj Das launched Craft Coffee in March 2021 with a pilot specialty kiosk aimed at making Indian Arabica approachable.',
  },
  {
    year: '2022',
    title: 'Experience Centres',
    detail:
      'Expanded into spacious standalone Experience Centres pairing micro-roasting, guided manual brewing, and full-kitchen dining.',
  },
  {
    year: '2023',
    title: 'House Innovations',
    detail:
      'Introduced signature raw coffee kombucha (Coffucha), Cold Cascara infusions, and in-house baked desserts designed to pair cleanly with coffee.',
  },
  {
    year: 'Today',
    title: 'Seven Kolkata Locations',
    detail:
      'Serving South Kolkata, Park Circus, Salt Lake, Sector V, New Town, and Lake Terrace — plus home-brewing boxes via craftcoffeebox.in.',
  },
];

export function StoryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story · Est. 2021, Kolkata"
        title="Direct-trade craft,"
        accent="rooted in Kolkata."
        subtitle="How a passion for single-estate Indian coffee grew into seven cafés, Experience Centres, and an online roastery across the city."
      />
      <StorySection />

      {/* Brand Journey Timeline */}
      <section className="bg-plaster/70 border-t border-espresso/10 py-16 md:py-24">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
          <div className="mb-12">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-terracotta">
              The Journey
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium text-espresso">
              Four chapters of <em className="italic text-cobalt">Craft Coffee.</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((step) => (
              <div key={step.year} className="border-t-2 border-espresso/20 pt-5">
                <p className="font-serif text-[2.2rem] font-medium leading-none text-terracotta">
                  {step.year}
                </p>
                <h3 className="mt-3 font-serif text-[1.45rem] font-medium text-espresso">{step.title}</h3>
                <p className="mt-2 text-[0.88rem] leading-[1.68] text-crema">{step.detail}</p>
              </div>
            ))}
          </div>

          {/* Visual craft strip */}
          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
            <figure className="overflow-hidden border border-espresso/12 bg-chalk">
              <img
                src="/images/facade-sign.jpg"
                alt="Craft Coffee carved wooden sign and arched wrought-iron balcony"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-center"
              />
              <figcaption className="px-5 py-3 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-crema">
                Carved wooden signage &amp; heritage arches
              </figcaption>
            </figure>
            <figure className="overflow-hidden border border-espresso/12 bg-chalk">
              <img
                src="/images/latte-cobalt.jpg"
                alt="Specialty lattes served in signature cobalt-blue ceramic cups"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-center"
              />
              <figcaption className="px-5 py-3 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-crema">
                Signature cobalt stoneware &amp; rosetta pours
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <PillarsSection />
      <NextChapter
        title="Browse manual brews, Coffucha & all-day plates"
        linkLabel="Explore Menu"
        to="/menu"
      />
    </>
  );
}
