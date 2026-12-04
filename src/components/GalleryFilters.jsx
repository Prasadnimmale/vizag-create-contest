import React from 'react';

export default function GalleryFilters({ categories, activeCategory, onChange }) {
  return (
    <div
      className="mt-10 flex flex-wrap gap-2.5"
      role="tablist"
      aria-label="Filter promotional videos by category"
    >
      {categories.map((category) => {
        const active = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(category)}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              active
                ? 'bg-[var(--gold)] text-[#0B0B0D] font-bold shadow-[0_6px_18px_rgba(212,175,55,0.28)]'
                : 'border border-[var(--border-dark)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[var(--border-gold)] hover:text-[var(--gold-bright)]'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
