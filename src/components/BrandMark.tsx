interface BrandMarkProps {
  variant?: 'wordmark' | 'medallion';
  className?: string;
}

/**
 * Renders the authentic original Craft Coffee brand logo directly from the uploaded asset.
 * - `wordmark`: Wide horizontal high-contrast crop inside a sleek dark badge for unmistakable readability in navbars.
 * - `medallion`: Full circular mosaic emblem rendered at large scale in footers.
 */
export function BrandMark({ variant = 'wordmark', className = '' }: BrandMarkProps) {
  if (variant === 'medallion') {
    return (
      <img
        src="/images/craft-coffee-logo.png"
        alt="Craft Coffee original logo"
        className={`rounded-full object-cover shadow-md ring-1 ring-chalk/15 ${className || 'h-24 w-24'}`}
        draggable={false}
      />
    );
  }

  return (
    <span
      className={`inline-flex items-center overflow-hidden rounded-md bg-black px-2 py-1 ring-1 ring-espresso/15 shadow-sm ${className}`}
    >
      <img
        src="/images/craft-coffee-wordmark.png"
        alt="Craft Coffee"
        className="h-9 sm:h-10 w-auto object-contain"
        draggable={false}
      />
    </span>
  );
}
