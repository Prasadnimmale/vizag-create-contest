import React from 'react';
import VideoPlayer from './VideoPlayer';

export default function CreatorVideoCard({ item, isActive, onActivate, onDeactivate }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-card)] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--border-gold)] hover:shadow-[0_18px_40px_rgba(212,175,55,0.12)]">
      <VideoPlayer
        videoUrl={item.videoUrl}
        poster={item.poster}
        title={item.title}
        category={item.category}
        durationLabel={item.duration}
        isActive={isActive}
        onActivate={() => onActivate(item.id)}
        onDeactivate={() => onDeactivate(item.id)}
      />

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-bold text-[var(--gold-bright)]">
          {item.creator}
        </p>

        <h3 className="mt-1.5 text-lg font-bold text-[var(--text-ivory)] leading-snug">
          {item.title}
        </h3>

        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-muted)]">
          {item.description}
        </p>
      </div>
    </article>
  );
}
