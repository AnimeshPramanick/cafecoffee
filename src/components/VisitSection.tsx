import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BUSINESS, OUTLETS } from '../data/cafeData';

export function VisitSection() {
  const [selectedOutletId, setSelectedOutletId] = useState(OUTLETS[0].id);
  const [guestName, setGuestName] = useState('');
  const [partySize, setPartySize] = useState('2');
  const [note, setNote] = useState('');

  const activeOutlet = OUTLETS.find((o) => o.id === selectedOutletId) ?? OUTLETS[0];
  const dynamicEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(activeOutlet.address)}&output=embed`;

  const handleWhatsAppEnquiry = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello Craft Coffee (${activeOutlet.name}),`,
      guestName.trim() ? `My name is ${guestName.trim()}.` : '',
      `I would like to enquire about seating for ${partySize} guest(s) at your ${activeOutlet.name} outlet.`,
      note.trim() ? `Note: ${note.trim()}` : '',
    ].filter(Boolean);
    const url = `https://wa.me/918777066605?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="visit" className="relative bg-limewash py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="max-w-2xl">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-terracotta">
            Visit &amp; Reservations · Kolkata
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.4rem,4.4vw,3.9rem)] font-medium leading-[1.04] text-espresso">
            Find your nearest <em className="italic text-cobalt">Craft Coffee.</em>
          </h2>
        </div>

        {/* Equal Outlet Switcher */}
        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Choose a Craft Coffee Kolkata outlet"
        >
          {OUTLETS.map((outlet) => {
            const active = outlet.id === selectedOutletId;
            return (
              <button
                key={outlet.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedOutletId(outlet.id)}
                className={`rounded-full px-4 py-2 text-[0.76rem] font-medium transition-all ${
                  active
                    ? 'bg-espresso text-chalk'
                    : 'border border-espresso/15 bg-chalk text-espresso/80 hover:border-cobalt hover:text-cobalt'
                }`}
              >
                {outlet.name}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Selected Outlet Info + Contact */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="border border-espresso/12 bg-chalk p-7 sm:p-8">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-terracotta" />
                <div>
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-cobalt">
                    {activeOutlet.format} · {activeOutlet.area}
                  </span>
                  <h3 className="mt-1 font-serif text-[1.6rem] font-medium text-espresso">
                    {activeOutlet.name}
                  </h3>
                  <p className="mt-2 text-[0.94rem] leading-[1.65] text-crema">{activeOutlet.address}</p>
                  <p className="mt-2 text-[0.84rem] text-crema/85">{activeOutlet.note}</p>
                  <a
                    href={activeOutlet.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-espresso px-5 py-2.5 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-chalk transition-colors hover:bg-terracotta"
                  >
                    Open Google Maps Directions
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="mt-7 border-t border-espresso/10 pt-6">
                <div className="flex items-center gap-2 text-espresso mb-2.5">
                  <Clock className="h-4 w-4 text-botanical" />
                  <h3 className="font-serif text-[1.28rem] font-medium">Opening Hours</h3>
                </div>
                <p className="text-[0.88rem] leading-[1.65] text-crema">
                  Experience Centres generally open daily <span className="font-mono text-espresso">8:00 AM – 10:30 PM</span>.
                  Mall outlets follow respective mall hours. Check Google Maps above for live daily hours at each branch.
                </p>
              </div>

              <div className="mt-7 border-t border-espresso/10 pt-6 flex flex-wrap gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-espresso/20 px-4 py-2 text-[0.76rem] font-medium text-espresso transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {BUSINESS.phoneDisplay}
                </a>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-espresso/20 px-4 py-2 text-[0.76rem] font-medium text-espresso transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email Craft Coffee
                </a>
              </div>
            </div>
          </div>

          {/* Right: Live Dynamic Map + Booking Partners + WhatsApp Enquiry */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="relative h-[320px] sm:h-[360px] w-full overflow-hidden border border-espresso/12 bg-plaster">
              <iframe
                key={activeOutlet.id}
                title={`Map showing Craft Coffee at ${activeOutlet.name}`}
                src={dynamicEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-10 h-full w-full grayscale-[18%] contrast-[1.03]"
              />
              <a
                href={activeOutlet.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-espresso/95 px-3.5 py-2 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-chalk shadow-md transition-colors hover:bg-terracotta"
              >
                Open in Google Maps
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            <div className="border border-espresso/12 bg-chalk p-7">
              <h3 className="font-serif text-[1.45rem] font-medium text-espresso">
                Reserve a Table or Order Online
              </h3>
              <p className="mt-1 text-[0.86rem] text-crema">
                Available across Kolkata dining &amp; delivery partners — choose your preferred branch on the platform:
              </p>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {BUSINESS.bookingLinks.map((partner) => (
                  <a
                    key={partner.label}
                    href={partner.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border border-espresso/12 bg-limewash/70 px-4 py-3.5 transition-all hover:border-cobalt hover:bg-chalk"
                  >
                    <div>
                      <span className="block text-[0.9rem] font-semibold text-espresso">{partner.label}</span>
                      <span className="block font-mono text-[0.62rem] uppercase tracking-[0.14em] text-crema/75">
                        {partner.role}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-cobalt transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ))}
              </div>
            </div>

            <form onSubmit={handleWhatsAppEnquiry} className="border border-espresso/12 bg-chalk p-7">
              <div className="flex items-center gap-2 text-botanical">
                <MessageCircle className="h-4 w-4" />
                <span className="font-mono text-[0.66rem] uppercase tracking-[0.18em]">
                  WhatsApp Enquiry · {activeOutlet.name}
                </span>
              </div>
              <p className="mt-2 text-[0.84rem] text-crema">
                Opens a pre-filled WhatsApp message directly for the selected outlet — no fake auto-confirmation.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="block font-mono text-[0.62rem] uppercase tracking-[0.14em] text-crema/75 mb-1.5">
                    Your Name
                  </span>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Optional"
                    className="w-full border border-espresso/18 bg-limewash/60 px-3.5 py-2.5 text-[0.88rem] text-espresso placeholder:text-crema/45 focus:border-cobalt focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="block font-mono text-[0.62rem] uppercase tracking-[0.14em] text-crema/75 mb-1.5">
                    Party Size
                  </span>
                  <select
                    value={partySize}
                    onChange={(e) => setPartySize(e.target.value)}
                    className="w-full border border-espresso/18 bg-limewash/60 px-3.5 py-2.5 text-[0.88rem] text-espresso focus:border-cobalt focus:outline-none"
                  >
                    {['1', '2', '3–4', '5–6', '7–8', '8+'].map((size) => (
                      <option key={size} value={size}>
                        {size} {size === '1' ? 'guest' : 'guests'}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="mt-4 block">
                <span className="block font-mono text-[0.62rem] uppercase tracking-[0.14em] text-crema/75 mb-1.5">
                  Message / Date &amp; Time Preference
                </span>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g., Saturday evening around 6:30 PM"
                  className="w-full border border-espresso/18 bg-limewash/60 px-3.5 py-2.5 text-[0.88rem] text-espresso placeholder:text-crema/45 focus:border-cobalt focus:outline-none"
                />
              </label>

              <button
                type="submit"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-botanical px-6 py-3 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-chalk transition-colors hover:bg-espresso"
              >
                <MessageCircle className="h-4 w-4" />
                Open Pre-filled WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
