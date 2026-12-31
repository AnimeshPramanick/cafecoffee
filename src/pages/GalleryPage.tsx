import { ArrowUpRight, Instagram } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GallerySection } from '../components/GallerySection';
import { NextChapter } from '../components/NextChapter';
import { BUSINESS } from '../data/cafeData';

export function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Visual Archive"
        title="Inside Craft Coffee,"
        accent="unfiltered."
        subtitle="Real photographs of our architecture, espresso bars, sunlit terraces, signature cobalt ceramic pours, and stoneware plates."
      />
      <GallerySection />

      {/* Instagram Editorial Strip */}
      <section className="bg-plaster/70 border-t border-espresso/10 py-16 md:py-20">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-terracotta">
              Daily Moments
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.2vw,2.7rem)] font-medium text-espresso">
              Follow seasonal pours on <em className="italic text-cobalt">Instagram.</em>
            </h2>
            <p className="mt-2 max-w-[50ch] text-[0.9rem] text-crema">
              New single-estate micro-lots, Coffucha releases, and events across all seven Kolkata locations.
            </p>
          </div>
          <a
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-espresso px-6 py-3.5 text-[0.74rem] font-medium uppercase tracking-[0.16em] text-chalk transition-colors hover:bg-cobalt"
          >
            <Instagram className="h-4 w-4" />
            {BUSINESS.instagramHandle}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <NextChapter
        title="Read what Kolkata regulars say about us"
        linkLabel="Read Reviews"
        to="/reviews"
      />
    </>
  );
}
