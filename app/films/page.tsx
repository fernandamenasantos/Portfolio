'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { films } from '@/data/films';
import FilmPlayer, { formatRuntime } from '@/components/films/FilmPlayer';
import type { Film } from '@/types';

export default function FilmsPage() {
  return (
    <div
      className="min-h-screen px-4 sm:px-6 pb-24"
      style={{
        background:
          'radial-gradient(ellipse 100% 50% at 50% 0%, rgba(139,92,246,0.15) 0%, rgba(139,92,246,0.05) 45%, var(--bg-base) 70%)',
      }}
    >
      <header className="max-w-6xl mx-auto pt-16 pb-12 sm:pb-16">
        <motion.h1
          initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.5 }}
          className="font-bold leading-none tracking-tight"
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 6vw, 5rem)' }}
        >
          Films
          <span style={{ color: 'var(--accent)', textShadow: '0 0 30px rgba(139,92,246,0.6)' }}>.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-4 flex items-center gap-3"
        >
          <div className="h-0.5 w-10" style={{ background: 'var(--accent)', opacity: 0.8 }} />
          <p
            className="text-sm uppercase"
            style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', letterSpacing: '0.25em' }}
          >
            Short films &amp; team productions
          </p>
        </motion.div>
      </header>

      <div className="max-w-6xl mx-auto space-y-24 sm:space-y-32">
        {films.map((film, i) => (
          <FilmSection key={film.id} film={film} index={i} />
        ))}
      </div>
    </div>
  );
}

function FilmSection({ film, index }: { film: Film; index: number }) {
  const [duration, setDuration] = useState<number | null>(null);
  const number = String(index + 1).padStart(2, '0');

  const meta = [String(film.year), film.logline, duration ? formatRuntime(duration) : null].filter(Boolean);

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      aria-labelledby={`film-${film.id}`}
    >
      <FilmPlayer film={film} onDuration={setDuration} />

      <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
        {/* Number + title */}
        <div className="md:col-span-5 flex gap-5 items-start">
          <span
            className="font-bold leading-none select-none"
            aria-hidden="true"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3rem, 5vw, 4.5rem)',
              color: 'transparent',
              WebkitTextStroke: '1px rgba(139,92,246,0.6)',
            }}
          >
            {number}
          </span>
          <div className="pt-1">
            <h2
              id={`film-${film.id}`}
              className="text-3xl sm:text-4xl font-bold tracking-tight"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
            >
              {film.title}
            </h2>
            <p className="mt-2 text-xs uppercase" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: '0.2em' }}>
              {meta.join('  ·  ')}
            </p>
          </div>
        </div>

        {/* Role + description */}
        <div className="md:col-span-7 md:pt-2">
          {film.roles && film.roles.length > 0 && (
            <div className="mb-4">
              <p className="text-[11px] uppercase mb-2" style={{ fontFamily: 'var(--font-mono)', letterSpacing: '0.2em', color: 'var(--text-muted)' }}>
                {film.roles.length > 1 ? 'My roles' : 'My role'}
              </p>
              <div className="flex flex-wrap gap-2">
                {film.roles.map((r) => (
                  <span
                    key={r}
                    className="text-[11px] uppercase px-3 py-1 rounded-full"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      letterSpacing: '0.15em',
                      color: 'var(--accent)',
                      background: 'rgba(139,92,246,0.12)',
                      border: '1px solid rgba(139,92,246,0.35)',
                    }}
                  >
                    {r}
                  </span>
                ))}
              </div>
            </div>
          )}
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {film.description}
          </p>
        </div>
      </div>
    </motion.section>
  );
}
