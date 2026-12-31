import { CRAFT_PILLARS } from '../data/cafeData';

export function PillarsSection() {
  return (
    <section className="relative bg-cobalt text-chalk py-24 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-brass">
              Why Kolkata Returns
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,3.9vw,3.4rem)] font-medium leading-[1.06]">
              Designed for <em className="italic text-brass">slow mornings</em> &amp; late pours.
            </h2>
            <p className="mt-5 text-[0.94rem] leading-[1.72] text-chalk/76 max-w-[38ch]">
              From signature cobalt-blue stoneware to micro-roasted Indian Arabica, every outlet balances
              specialty coffee precision with warm neighbourhood hospitality.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-chalk/18 border-t border-b border-chalk/18">
            {CRAFT_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="group grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline transition-colors hover:bg-chalk/[0.04] px-2 -mx-2"
              >
                <span className="font-mono text-[0.74rem] tracking-[0.16em] text-brass sm:col-span-1">
                  {pillar.number}
                </span>
                <h3 className="font-serif text-[1.6rem] font-medium text-chalk sm:col-span-5">
                  {pillar.title}
                </h3>
                <p className="text-[0.9rem] leading-[1.68] text-chalk/78 sm:col-span-6">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
