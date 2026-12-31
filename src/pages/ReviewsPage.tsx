import { PageHeader } from '../components/PageHeader';
import { ReviewsSection } from '../components/ReviewsSection';
import { NextChapter } from '../components/NextChapter';

const MENTION_HIGHLIGHTS = [
  { metric: '570', label: 'Ambience Mentions', detail: 'Bright heritage aesthetics, lighting, and relaxed energy.' },
  { metric: '47', label: 'Hospitality Mentions', detail: 'Courteous, unhurried, and helpful bar and floor staff.' },
  { metric: '35', label: 'Outdoor Seating', detail: 'Potted palms, pergola shade, and evening breeze.' },
  { metric: '34', label: 'Pet-Friendly Notes', detail: 'Welcoming four-legged companions in outdoor spaces.' },
];

export function ReviewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Guest Perspectives"
        title="Voices from"
        accent="Kolkata."
        subtitle="Verified reviews, tasting notes, and recurring guest highlights sampled from Google Maps."
      />
      <ReviewsSection />

      {/* Recurring Theme Highlights */}
      <section className="bg-cobalt text-chalk py-16 md:py-20">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-brass mb-8">
            Sampled Google Topic Breakdown
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MENTION_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="border-t border-chalk/25 pt-5">
                <p className="font-serif text-[2.8rem] font-medium leading-none text-brass">
                  {item.metric}
                </p>
                <h3 className="mt-2 font-serif text-[1.35rem] text-chalk">{item.label}</h3>
                <p className="mt-1.5 text-[0.84rem] leading-[1.6] text-chalk/76">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            <figure className="overflow-hidden border border-chalk/20">
              <img
                src="/images/terrace.jpg"
                alt="Sunlit bamboo pergola terrace with wicker seating and palms"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="bg-espresso/40 px-4 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-chalk/85">
                Open-air bamboo terrace seating
              </figcaption>
            </figure>
            <figure className="overflow-hidden border border-chalk/20">
              <img
                src="/images/gate.jpg"
                alt="Arched greenery-wrapped entrance gate and warm interior lighting"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="bg-espresso/40 px-4 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-chalk/85">
                Arched garden entrance &amp; warm evening light
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <NextChapter
        title="Find the Craft Coffee outlet closest to you"
        linkLabel="All 7 Outlets"
        to="/outlets"
      />
    </>
  );
}
