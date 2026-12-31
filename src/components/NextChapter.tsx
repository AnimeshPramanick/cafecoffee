import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface NextChapterProps {
  eyebrow?: string;
  title: string;
  linkLabel: string;
  to: string;
  dark?: boolean;
}

/** Calm editorial navigation band at the end of each page guiding visitors naturally to the next chapter */
export function NextChapter({
  eyebrow = 'Continue Exploring',
  title,
  linkLabel,
  to,
  dark = false,
}: NextChapterProps) {
  return (
    <section
      className={`border-t py-14 md:py-16 ${
        dark
          ? 'bg-espresso text-chalk border-chalk/12'
          : 'bg-limewash text-espresso border-espresso/10'
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center md:px-10 lg:px-14">
        <div>
          <p className={`font-mono text-[0.66rem] uppercase tracking-[0.2em] ${dark ? 'text-brass' : 'text-terracotta'}`}>
            {eyebrow}
          </p>
          <h2 className="mt-1.5 font-serif text-[clamp(1.75rem,3vw,2.4rem)] font-medium leading-tight">
            {title}
          </h2>
        </div>

        <Link
          to={to}
          className={`group inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3.5 text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-colors ${
            dark
              ? 'bg-brass text-espresso hover:bg-chalk'
              : 'bg-espresso text-chalk hover:bg-terracotta'
          }`}
        >
          {linkLabel}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
