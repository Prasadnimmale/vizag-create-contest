import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Loader2,
  AlertCircle,
} from 'lucide-react';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function VideoPlayer({
  videoUrl,
  poster,
  title,
  category,
  durationLabel,
  isActive,
  onActivate,
  onDeactivate,
  onPlayingStateChange,
}) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(!videoUrl);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    onPlayingStateChange?.(isPlaying);
  }, [isPlaying, onPlayingStateChange]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!isActive && !video.paused) {
      video.pause();
      setIsPlaying(false);
      setIsLoading(false);
    }
  }, [isActive]);

  useEffect(() => {
    const video = videoRef.current;
    return () => {
      if (video && !video.paused) {
        video.pause();
      }
    };
  }, []);

  const togglePlay = async () => {
    if (hasError) return;
    const video = videoRef.current;
    if (!video) return;

    if (video.paused || video.ended) {
      onActivate();
      setIsLoading(true);
      try {
        await video.play();
        setIsPlaying(true);
        setIsLoading(false);
      } catch {
        video.muted = true;
        setIsMuted(true);
        try {
          await video.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        } finally {
          setIsLoading(false);
        }
      }
    } else {
      video.pause();
      setIsPlaying(false);
      setIsLoading(false);
      onDeactivate();
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const next = !isMuted;
    video.muted = next;
    setIsMuted(next);
  };

  const handleFullscreen = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    const container = containerRef.current;
    if (video?.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    } else if (video?.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    } else if (container?.requestFullscreen) {
      container.requestFullscreen().catch(() => {});
    }
  };

  const handleSeek = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    video.currentTime = ratio * video.duration;
    setCurrentTime(video.currentTime);
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  if (hasError) {
    return (
      <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center bg-[#0B0B0D] p-6 text-center text-[var(--text-ivory)]">
        <AlertCircle className="h-8 w-8 text-[var(--gold)] mb-3" />
        <p className="text-sm font-bold">Video Currently Unavailable</p>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          The MP4 asset for {title} could not be loaded.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onClick={togglePlay}
      className="relative aspect-[4/5] w-full overflow-hidden bg-[#0B0B0D] cursor-pointer select-none"
    >
      <video
        ref={videoRef}
        src={videoUrl}
        poster={poster}
        preload="none"
        playsInline
        muted={isMuted}
        onLoadStart={() => isActive && setIsLoading(true)}
        onWaiting={() => setIsLoading(true)}
        onCanPlay={() => setIsLoading(false)}
        onPlaying={() => {
          setIsLoading(false);
          setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
          onDeactivate();
        }}
        onError={() => {
          setIsLoading(false);
          setIsPlaying(false);
          setHasError(true);
        }}
        aria-label={`${title} — ${category} promotional video`}
        className={`h-full w-full transition-transform duration-500 ${
          isPlaying ? 'object-contain bg-[#0B0B0D]' : 'object-cover group-hover:scale-[1.02]'
        }`}
      />

      {!isPlaying && (
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/45"
          aria-hidden="true"
        />
      )}

      {/* Top Category Badge */}
      <div className="pointer-events-none absolute top-3 inset-x-3 z-10 flex items-center justify-start gap-2">
        <span className="rounded-full border border-[var(--border-gold)] bg-black/80 backdrop-blur-sm px-3 py-1 text-[11px] font-bold text-[var(--gold-bright)]">
          {category}
        </span>
      </div>

      {/* Loading Indicator */}
      {isLoading && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black/55 backdrop-blur-[2px]">
          <div className="flex items-center gap-2 rounded-full border border-[var(--border-gold)] bg-[#141418] px-4 py-2 text-xs font-bold text-[var(--gold-bright)] shadow-lg">
            <Loader2 className="h-4 w-4 animate-spin text-[var(--gold)]" />
            Loading video...
          </div>
        </div>
      )}

      {/* Centered Play Button Overlay */}
      {!isPlaying && !isLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            aria-label={`Play ${title}`}
            className="flex h-15 w-15 items-center justify-center rounded-full bg-[var(--gold)] text-[#0B0B0D] shadow-[0_10px_30px_rgba(212,175,55,0.45)] ring-4 ring-black/40 transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--gold-bright)] cursor-pointer"
          >
            <Play className="h-6 w-6 fill-current ml-0.5" />
          </button>
        </div>
      )}

      {/* Bottom Interactive Controls Bar */}
      <div
        className={`absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-3.5 pt-8 pb-3 transition-opacity duration-200 ${
          isPlaying ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          role="slider"
          aria-label="Video playback progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          tabIndex={0}
          onClick={handleSeek}
          className="mb-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/25 cursor-pointer"
        >
          <div
            className="h-full rounded-full bg-[var(--gold)] transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 hover:bg-white/25 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 fill-current" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Play
                </>
              )}
            </button>
            <span className="text-[11px] font-medium text-white/85 tabular-nums">
              {formatTime(currentTime)} / {duration ? formatTime(duration) : durationLabel}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? `Unmute ${title}` : `Mute ${title}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm transition-colors cursor-pointer"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4 text-[var(--gold-bright)]" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={handleFullscreen}
              aria-label={`Fullscreen ${title}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm transition-colors cursor-pointer"
            >
              <Maximize className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
