import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';
import GalleryFilters from './GalleryFilters';
import CreatorVideoCard from './CreatorVideoCard';
import { GALLERY_CATEGORIES, VIDEO_GALLERY_ITEMS } from '../data/videoGalleryConfig';

export default function FeaturedCreatorGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeVideoId, setActiveVideoId] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? VIDEO_GALLERY_ITEMS
      : VIDEO_GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setActiveVideoId(null);
  };

  return (
    <section
      id="gallery"
      className="relative py-14 sm:py-20 lg:py-28 bg-[var(--bg-charcoal)] border-t border-[var(--border-dark)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <SectionHeader
              eyebrow="Featured Creator Gallery"
              title="Discover Vizag."
              highlight="Discover More. Save More."
              description="Real local businesses. Real offers. Real savings. Explore how My City Coupons connects you with the best local deals."
            />

            <a
              href="https://mycitycoupons.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start lg:self-end rounded-lg border border-[var(--border-gold)] bg-[var(--gold-soft)] px-4 py-2.5 text-xs font-bold text-[var(--gold-bright)] hover:bg-[var(--gold)] hover:text-[#0B0B0D] transition-colors shrink-0"
            >
              Visit mycitycoupons.in
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </ScrollReveal>

        <GalleryFilters
          categories={GALLERY_CATEGORIES}
          activeCategory={activeCategory}
          onChange={handleCategoryChange}
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 65} className="h-full">
              <CreatorVideoCard
                item={item}
                isActive={activeVideoId === item.id}
                onActivate={(id) => setActiveVideoId(id)}
                onDeactivate={(id) =>
                  setActiveVideoId((current) => (current === id ? null : current))
                }
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
