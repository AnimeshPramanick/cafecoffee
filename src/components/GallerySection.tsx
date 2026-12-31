import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/cafeData';

const CATEGORIES: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Architecture',
  'Interiors',
  'Terrace',
  'Coffee & Table',
];

export function GallerySection() {
  const [filter, setFilter] = useState<'All' | GalleryPhoto['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    filter === 'All' ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((p) => p.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i === null ? 0 : (i + 1) % visiblePhotos.length));
      if (e.key === 'ArrowLeft')
        setLightboxIndex((i) => (i === null ? 0 : (i - 1 + visiblePhotos.length) % visiblePhotos.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, visiblePhotos.length]);

  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  return (
    <section id="gallery" className="bg-chalk py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-crema/75">
            Filter by category
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery photos">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setLightboxIndex(null);
                }}
                aria-pressed={filter === cat}
                className={`rounded-full px-4 py-2 text-[0.72rem] font-medium uppercase tracking-[0.14em] transition-all ${
                  filter === cat
                    ? 'bg-espresso text-chalk'
                    : 'border border-espresso/15 text-espresso/75 hover:border-espresso/45'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Sealed 4x3 editorial masonry grid (zero orphan gaps on desktop) */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[270px] md:auto-rows-[290px]">
          {visiblePhotos.map((photo, index) => {
            let spanClass = '';
            if (filter === 'All') {
              if (photo.id === 'facade-tree' || photo.id === 'interior-retail') {
                spanClass = 'sm:col-span-2';
              } else if (photo.id === 'gate' || photo.id === 'latte-cobalt') {
                spanClass = 'sm:row-span-2';
              }
            }

            return (
              <motion.figure
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative overflow-hidden bg-plaster ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="block h-full w-full text-left"
                  aria-label={`Open photo: ${photo.title}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    style={{ objectPosition: photo.objectPosition ?? 'center' }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.045]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/30 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-95" />
                  <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-chalk/90 text-espresso opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 text-chalk">
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-brass">
                      {photo.category}
                    </span>
                    <p className="mt-1 font-serif text-[1.35rem] leading-tight">{photo.title}</p>
                    <p className="mt-1 text-[0.78rem] text-chalk/85 line-clamp-2 hidden sm:block">
                      {photo.caption}
                    </p>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>

        <p className="mt-6 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-crema/65">
          Real venue and coffee photography from Craft Coffee’s Kolkata Experience Centre gallery.
        </p>
      </div>

      {/* Fullscreen accessible lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-espresso/95 p-4 sm:p-8 backdrop-blur-sm"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-chalk/25 text-chalk transition-colors hover:bg-chalk hover:text-espresso"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              className="relative flex max-h-[78vh] w-full max-w-5xl items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length)}
                aria-label="Previous photo"
                className="absolute left-0 sm:-left-14 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-espresso/75 border border-chalk/25 text-chalk hover:bg-chalk hover:text-espresso"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[75vh] w-auto max-w-full object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)}
                aria-label="Next photo"
                className="absolute right-0 sm:-right-14 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-espresso/75 border border-chalk/25 text-chalk hover:bg-chalk hover:text-espresso"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 max-w-xl text-center text-chalk" onClick={(e) => e.stopPropagation()}>
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-brass">
                {activePhoto.category} · {lightboxIndex + 1} / {visiblePhotos.length}
              </p>
              <h3 className="mt-1 font-serif text-2xl">{activePhoto.title}</h3>
              <p className="mt-1 text-sm text-chalk/75">{activePhoto.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
