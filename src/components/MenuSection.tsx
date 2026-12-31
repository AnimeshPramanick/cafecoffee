import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, X } from 'lucide-react';
import { BUSINESS, MENU_CATEGORIES } from '../data/cafeData';

export function MenuSection() {
  const [activeTab, setActiveTab] = useState(MENU_CATEGORIES[0].id);
  const [showCoverModal, setShowCoverModal] = useState(false);

  const category = MENU_CATEGORIES.find((c) => c.id === activeTab) ?? MENU_CATEGORIES[0];

  return (
    <section id="menu" className="relative bg-terrazzo-subtle py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-14">
        {/* Utility action bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-crema/75">
            Select a category to browse
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setShowCoverModal(true)}
              className="inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-chalk px-4 py-2.5 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
            >
              <BookOpen className="h-3.5 w-3.5" />
              See Printed Cover
            </button>
            <a
              href={BUSINESS.bookingLinks[2].href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[0.76rem] font-medium uppercase tracking-[0.14em] text-cobalt transition-colors hover:text-terracotta"
            >
              Live Pricing on Zomato
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Category underline tabs */}
        <div
          className="mt-8 flex gap-2 overflow-x-auto border-b border-espresso/12 pb-px"
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU_CATEGORIES.map((cat) => {
            const active = cat.id === activeTab;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(cat.id)}
                className={`relative whitespace-nowrap px-4 py-3.5 text-[0.78rem] font-medium uppercase tracking-[0.14em] transition-colors ${
                  active ? 'text-espresso' : 'text-crema/70 hover:text-espresso'
                }`}
              >
                {cat.label}
                {active && (
                  <motion.span
                    layoutId="menu-tab-indicator"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-terracotta"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Printed editorial menu sheet */}
        <div className="mt-10 border border-espresso/12 bg-chalk shadow-[0_24px_70px_-32px_rgba(30,23,19,0.2)]">
          <div className="mosaic-rule-subtle" aria-hidden="true" />
          <div className="p-6 sm:p-10 md:p-14">
            <div className="mb-10 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-espresso/10 pb-5">
              <h3 className="font-serif text-[2rem] font-medium text-espresso">{category.label}</h3>
              <p className="text-[0.86rem] italic font-serif text-crema">{category.subtitle}</p>
            </div>

            <AnimatePresence mode="wait">
              <motion.ul
                key={category.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-x-14 gap-y-8 md:grid-cols-2"
              >
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="border-b border-espresso/10 pb-6 flex flex-col justify-between md:last:odd:col-span-2"
                  >
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-serif text-[1.42rem] font-medium text-espresso">{item.name}</h4>
                        {item.tag && (
                          <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-cobalt border border-cobalt/25 px-2.5 py-0.5 rounded-full">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-[0.9rem] leading-[1.68] text-crema">{item.description}</p>
                    </div>
                    {item.note && (
                      <p className="mt-3 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-terracotta">
                        ★ {item.note}
                      </p>
                    )}
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>

            {/* Honest factual footnote */}
            <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-espresso/10 pt-6 text-[0.8rem] text-crema/80">
              <p>
                {BUSINESS.priceNote} · Menu items curated from Craft Coffee Kolkata offerings. Exact pricing and
                availability may vary slightly by outlet format (Experience Centres vs. mall counters).
              </p>
              <a
                href={BUSINESS.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap font-mono text-[0.68rem] uppercase tracking-[0.14em] text-espresso underline underline-offset-4 hover:text-terracotta"
              >
                Shop Whole Beans Online
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Real printed menu cover modal */}
      <AnimatePresence>
        {showCoverModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-espresso/80 p-6 backdrop-blur-sm"
            onClick={() => setShowCoverModal(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Craft Coffee printed menu cover"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-md w-full bg-chalk p-4 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowCoverModal(false)}
                aria-label="Close preview"
                className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-espresso text-chalk"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src="/images/menu-cover.jpg"
                alt="Craft Coffee printed menu cover featuring harvest artwork and mosaic border"
                className="w-full max-h-[75vh] object-contain"
              />
              <p className="mt-3 text-center font-mono text-[0.66rem] uppercase tracking-[0.14em] text-crema">
                Craft Coffee printed menu cover · Kolkata
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
