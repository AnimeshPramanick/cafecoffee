import { useState } from 'react';
import { ArrowUpRight, Quote, Star } from 'lucide-react';
import { BUSINESS, REVIEWS } from '../data/cafeData';

export function ReviewsSection() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const filteredReviews = selectedTopic
    ? REVIEWS.filter((r) => r.topicTags.includes(selectedTopic))
    : REVIEWS;

  return (
    <section id="reviews" className="bg-plaster/70 py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Rating Monograph */}
          <div className="lg:col-span-4">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-terracotta">
              Verified Google Reviews
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.3rem,4vw,3.5rem)] font-medium leading-[1.06] text-espresso">
              Voices from <em className="italic text-cobalt">Kolkata.</em>
            </h2>

            <div className="mt-8 border border-espresso/12 bg-chalk p-7">
              <div className="flex items-end gap-3">
                <span className="font-serif text-[4rem] font-medium leading-none text-espresso">
                  {BUSINESS.rating.toFixed(1)}
                </span>
                <div className="pb-1.5">
                  <div className="flex items-center gap-0.5" aria-label="4.5 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`h-4 w-4 ${
                          n <= 4 ? 'fill-brass text-brass' : 'fill-brass/50 text-brass'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-crema">
                    {BUSINESS.totalReviews.toLocaleString()} Google Reviews (Sampled)
                  </p>
                </div>
              </div>

              {/* Exact Google star breakdown */}
              <div className="mt-6 space-y-2.5">
                {BUSINESS.ratingBreakdown.map((row) => {
                  const pct = Math.round((row.count / BUSINESS.totalReviews) * 100);
                  return (
                    <div key={row.stars} className="flex items-center gap-3 text-[0.76rem]">
                      <span className="w-8 font-mono text-espresso/80">{row.stars}★</span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-espresso/10">
                        <div
                          className="h-full rounded-full bg-terracotta"
                          style={{ width: `${Math.max(pct, 2)}%` }}
                        />
                      </div>
                      <span className="w-12 text-right font-mono text-crema/75">
                        {row.count.toLocaleString()}
                      </span>
                    </div>
                  );
                })}
              </div>

              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-cobalt hover:text-terracotta"
              >
                Read all reviews on Google Maps
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right topic chips & real verbatim quotes */}
          <div className="lg:col-span-8">
            <div className="mb-8">
              <p className="mb-3 font-mono text-[0.64rem] uppercase tracking-[0.18em] text-crema/75">
                Filter quotes by topic:
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedTopic(null)}
                  aria-pressed={selectedTopic === null}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[0.68rem] transition-colors ${
                    selectedTopic === null
                      ? 'bg-espresso text-chalk'
                      : 'border border-espresso/15 bg-chalk text-espresso/80 hover:border-espresso/40'
                  }`}
                >
                  All highlights
                </button>
                {BUSINESS.topicChips
                  .filter((chip) => REVIEWS.some((r) => r.topicTags.includes(chip.label)))
                  .map((chip) => {
                    const active = selectedTopic === chip.label;
                    return (
                      <button
                        key={chip.label}
                        type="button"
                        onClick={() => setSelectedTopic(active ? null : chip.label)}
                        aria-pressed={active}
                        className={`rounded-full px-3.5 py-1.5 font-mono text-[0.68rem] transition-colors ${
                          active
                            ? 'bg-cobalt text-chalk'
                            : 'border border-espresso/15 bg-chalk text-espresso/80 hover:border-cobalt'
                        }`}
                      >
                        {chip.label} <span className="opacity-65">({chip.count})</span>
                      </button>
                    );
                  })}
              </div>
              <p className="mt-3 text-[0.76rem] text-crema/75">
                Also frequently mentioned on Google:{' '}
                <span className="font-medium text-espresso">
                  pet friendly (34) · cheesecake (10) · tiramisu (7) · balcony seating (4)
                </span>
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredReviews.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between border border-espresso/10 bg-chalk p-7 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star key={idx} className="h-3.5 w-3.5 fill-brass text-brass" />
                        ))}
                      </div>
                      <Quote className="h-5 w-5 text-terracotta/35" aria-hidden="true" />
                    </div>

                    <p className="mt-5 font-serif text-[1.18rem] leading-[1.58] text-espresso">
                      “{review.quote}”
                    </p>

                    {review.highlightDish && (
                      <p className="mt-4 font-mono text-[0.63rem] uppercase tracking-[0.14em] text-cobalt">
                        Tried: {review.highlightDish}
                      </p>
                    )}
                  </div>

                  <footer className="mt-6 border-t border-espresso/10 pt-4 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[0.86rem] font-semibold text-espresso">{review.author}</p>
                      <p className="text-[0.72rem] text-crema/75">{review.badge}</p>
                    </div>
                    <span className="font-mono text-[0.64rem] text-crema/65">{review.timeAgo}</span>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
