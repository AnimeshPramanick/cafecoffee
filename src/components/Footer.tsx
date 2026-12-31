import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { BUSINESS } from '../data/cafeData';
import { BrandMark } from './BrandMark';

export function Footer() {
  return (
    <footer className="dark-section bg-espresso text-chalk">
      <div className="mosaic-rule" aria-hidden="true" />
      <div className="mx-auto max-w-[1400px] px-6 pb-12 pt-20 md:px-10 lg:px-14">
        {/* Monumental typographic header */}
        <div className="flex flex-col gap-8 border-b border-chalk/12 pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-5 mb-6">
              <BrandMark variant="medallion" className="h-24 w-24" />
              <div>
                <p className="font-serif text-[clamp(2.4rem,5.2vw,4.4rem)] font-medium leading-[0.95] tracking-[-0.02em] text-chalk">
                  Craft Coffee
                </p>
                <p className="mt-2 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-brass">
                  Experience Centres &amp; Cafés · Kolkata
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3">
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-chalk/22 px-5 py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.16em] text-chalk transition-colors hover:border-brass hover:text-brass"
            >
              <Instagram className="h-4 w-4" />
              {BUSINESS.instagramHandle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={BUSINESS.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-chalk/65 hover:text-brass transition-colors"
            >
              Shop Beans · craftcoffeebox.in
            </a>
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 text-[0.86rem]">
          <div>
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-brass mb-3">Locations</p>
            <p className="leading-[1.7] text-chalk/78">
              7 cafés &amp; experience centres across Kolkata — Ballygunge, Salt Lake, Quest Mall, Sector V,
              Rajarhat &amp; Lake Terrace.
            </p>
            <Link
              to="/outlets"
              className="mt-2 inline-block font-mono text-[0.68rem] uppercase tracking-[0.14em] text-brass hover:text-chalk transition-colors"
            >
              View All Outlets →
            </Link>
          </div>

          <div>
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-brass mb-3">Hours</p>
            <p className="leading-[1.7] text-chalk/78">Monday – Sunday</p>
            <p className="font-mono text-[0.78rem] text-chalk">8:00 AM – 10:30 PM IST</p>
          </div>

          <div>
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-brass mb-3">Explore</p>
            <ul className="space-y-2 text-chalk/78">
              {[
                ['Home', '/'],
                ['Our Story', '/story'],
                ['Menu Monograph', '/menu'],
                ['Photo Gallery', '/gallery'],
                ['Guest Reviews', '/reviews'],
                ['Outlets & Visit', '/outlets'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-brass transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-brass mb-3">Connect</p>
            <ul className="space-y-2 text-chalk/78">
              <li>
                <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brass">
                  Google Business Profile
                </a>
              </li>
              <li>
                <a href={BUSINESS.phoneHref} className="hover:text-brass">
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${BUSINESS.email}`} className="hover:text-brass break-all">
                  {BUSINESS.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-chalk/12 pt-8 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-chalk/50">
          <p>© {new Date().getFullYear()} Craft Coffee · Kolkata</p>
          <p>7 Outlets Across Kolkata · Est. 2021</p>
        </div>
      </div>
    </footer>
  );
}
