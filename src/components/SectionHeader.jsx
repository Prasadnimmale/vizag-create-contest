import React from 'react';

export default function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
  headingTag: HeadingTag = 'h2',
}) {
  const isCentered = align === 'center';

  return (
    <div className={`max-w-3xl ${isCentered ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 rounded-full border border-[var(--border-gold)] bg-[var(--gold-soft)] px-3.5 py-1.5 mb-5 text-[var(--gold-bright)] ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" />
          <span className="text-xs font-medium uppercase tracking-[0.16em]">
            {eyebrow}
          </span>
        </div>
      )}

      <HeadingTag className="text-[26px] sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-[1.15] text-[var(--text-ivory)]">
        {title}{' '}
        {highlight && (
          <span className="text-[var(--gold)]">{highlight}</span>
        )}
      </HeadingTag>

      {description && (
        <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg font-normal leading-relaxed text-[var(--text-muted)]">
          {description}
        </p>
      )}
    </div>
  );
}
