'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Film } from '@/types';

export function formatRuntime(seconds: number): string {
  const s = Math.round(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/**
 * 16:9 cinema-style player. Shows the poster (or an early frame) with a large
 * play button; the first click starts the film from the beginning with sound
 * and native controls.
 */
export default function FilmPlayer({
  film,
  onDuration,
}: {
  film: Film;
  onDuration?: (seconds: number) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);

  const start = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.muted = false;
    setPlaying(true);
    void v.play();
  };

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl"
      style={{
        aspectRatio: '16 / 9',
        background: '#040408',
        border: `1px solid ${hover && !playing ? 'rgba(139,92,246,0.45)' : 'var(--border-subtle)'}`,
        boxShadow: hover && !playing
          ? '0 0 0 1px rgba(139,92,246,0.15), 0 30px 80px -20px rgba(139,92,246,0.35)'
          : '0 30px 80px -30px rgba(0,0,0,0.8)',
        transition: 'border-color 0.3s ease, box-shadow 0.4s ease',
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <video
        ref={videoRef}
        // #t=3 makes browsers show a real frame when no poster image exists
        src={playing ? film.video : `${film.video}#t=3`}
        poster={film.poster}
        preload="metadata"
        playsInline
        controls={playing}
        onLoadedMetadata={(e) => onDuration?.(e.currentTarget.duration)}
        onEnded={() => setPlaying(false)}
        className="absolute inset-0 w-full h-full object-contain"
        aria-label={film.title}
      />

      <AnimatePresence>
        {!playing && (
          <motion.button
            type="button"
            onClick={start}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center cursor-pointer"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.55) 100%)',
            }}
            aria-label={`Play ${film.title}`}
          >
            <motion.span
              animate={{ scale: hover ? 1.08 : 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="relative flex items-center justify-center rounded-full w-16 h-16 sm:w-20 sm:h-20"
              style={{
                background: 'rgba(139,92,246,0.9)',
                boxShadow: '0 0 40px rgba(139,92,246,0.6)',
              }}
            >
              {/* soft pulse ring */}
              <motion.span
                className="absolute inset-0 rounded-full"
                style={{ border: '1px solid rgba(139,92,246,0.8)' }}
                animate={{ scale: [1, 1.5], opacity: [0.7, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: 'easeOut' }}
              />
              <svg width="26" height="26" viewBox="0 0 24 24" fill="white" style={{ marginLeft: 3 }} aria-hidden="true">
                <path d="M7 4.5v15a1 1 0 0 0 1.52.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5z" />
              </svg>
            </motion.span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
