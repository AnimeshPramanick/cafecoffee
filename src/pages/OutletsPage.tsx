import { PageHeader } from '../components/PageHeader';
import { OutletsSection } from '../components/OutletsSection';
import { VisitSection } from '../components/VisitSection';
import { NextChapter } from '../components/NextChapter';

export function OutletsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Locations & Reservations"
        title="Seven outlets,"
        accent="across Kolkata."
        subtitle="Browse every Craft Coffee Experience Centre, mall counter, and neighbourhood café — select any location below for live directions, maps, or WhatsApp enquiries."
      />

      {/* Real Atmosphere Strip */}
      <section className="bg-limewash border-b border-espresso/10 py-10 md:py-12">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              src: '/images/facade-tree.jpg',
              alt: 'White heritage bungalow facade shaded by mature trees',
              caption: 'Experience Centre Exteriors',
            },
            {
              src: '/images/interior-retail.jpg',
              alt: 'Terrazzo espresso hall and retail gourmet coffee shelves',
              caption: 'Espresso Bars & Bean Shelves',
            },
            {
              src: '/images/terrace.jpg',
              alt: 'Outdoor bamboo pergola terrace seating with potted palms',
              caption: 'Open-Air Terrace Corners',
            },
          ].map((photo) => (
            <figure key={photo.src} className="overflow-hidden border border-espresso/10 bg-chalk">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
              <figcaption className="px-4 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-crema">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <OutletsSection />
      <VisitSection />
      <NextChapter
        eyebrow="Before You Visit"
        title="Preview pour-overs, Coffucha & all-day plates"
        linkLabel="Explore Menu"
        to="/menu"
      />
    </>
  );
}
