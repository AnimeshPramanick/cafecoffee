interface PageHeaderProps {
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle: string;
  dark?: boolean;
}

/** Shared editorial header band giving every dedicated route a calm, consistent architectural opening */
export function PageHeader({ eyebrow, title, accent, subtitle, dark = false }: PageHeaderProps) {
  return (
    <section
      className={`relative pt-32 pb-14 md:pt-36 md:pb-16 border-b ${
        dark
          ? 'bg-espresso text-chalk border-chalk/12'
          : 'bg-terrazzo-subtle text-espresso border-espresso/10'
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <p className={`font-mono text-[0.7rem] uppercase tracking-[0.22em] ${dark ? 'text-brass' : 'text-terracotta'}`}>
          {eyebrow}
        </p>
        <h1 className="mt-3 font-serif text-[clamp(2.8rem,5.2vw,4.6rem)] font-medium leading-[1.02] tracking-[-0.02em]">
          {title}{' '}
          {accent && (
            <em className={`italic font-normal ${dark ? 'text-brass' : 'text-cobalt'}`}>{accent}</em>
          )}
        </h1>
        <p className={`mt-5 max-w-[60ch] text-[0.98rem] leading-[1.72] ${dark ? 'text-chalk/75' : 'text-crema'}`}>
          {subtitle}
        </p>
      </div>
    </section>
  );
}
