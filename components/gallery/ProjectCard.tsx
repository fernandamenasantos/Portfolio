'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Project } from '@/types';

interface Props {
  project: Project;
  index: number;
  featured?: boolean;
  variant?: 'default' | 'hero';
}

export default function ProjectCard({ project, index, featured = false, variant = 'default' }: Props) {
  const tiltRef = useRef<HTMLDivElement>(null);
  const [tiltTransform, setTiltTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  const [tiltTransition, setTiltTransition] = useState('transform 0.4s ease');
  const [highlight, setHighlight] = useState({ x: 50, y: 50, visible: false });

  const maxAngle = variant === 'hero' ? 6 : 12;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTiltTransform(
      `perspective(900px) rotateX(${(y - 0.5) * -maxAngle}deg) rotateY(${(x - 0.5) * maxAngle}deg) scale3d(1.015,1.015,1.015)`
    );
    setTiltTransition('transform 0.1s ease');
    setHighlight({ x: x * 100, y: y * 100, visible: true });
  }

  function handleMouseLeave() {
    setTiltTransform('perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
    setTiltTransition('transform 0.45s ease');
    setHighlight((h) => ({ ...h, visible: false }));
  }

  if (variant === 'hero') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="group"
      >
        <div
          ref={tiltRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ transform: tiltTransform, transition: tiltTransition, transformStyle: 'preserve-3d', willChange: 'transform' }}
        >
        <Link href={`/project/${project.id}`}>
          <div
            className="rounded-2xl overflow-hidden flex flex-col sm:flex-row cursor-pointer transition-all duration-300 relative"
            style={{
              background: '#07070c',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at ${highlight.x}% ${highlight.y}%, rgba(139,92,246,0.18) 0%, rgba(255,255,255,0.03) 45%, transparent 70%)`,
                opacity: highlight.visible ? 1 : 0,
                transition: 'opacity 0.25s ease',
                pointerEvents: 'none',
                zIndex: 5,
                borderRadius: 'inherit',
              }}
            />
            {/* Left — info panel */}
            <div
              className="w-full sm:w-[360px] shrink-0 flex flex-col justify-between p-5 sm:p-9 order-2 sm:order-1"
              style={{ borderTop: '1px solid var(--border-subtle)' }}
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px w-8" style={{ background: 'var(--accent)' }} />
                  <p
                    className="text-xs font-mono tracking-widest uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Featured Work
                  </p>
                </div>

                <h2
                  className="font-bold leading-tight tracking-tight"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.75rem, 2.5vw, 2.4rem)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {project.title}
                </h2>

                <p className="text-sm mt-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-5">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2 py-0.5 rounded"
                      style={{
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border-medium)',
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{project.year}</span>
                    <span style={{ color: 'var(--border-medium)' }}>·</span>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{project.software[0]}</span>
                    {project.relatedProjects && project.relatedProjects.length > 0 && (
                      <>
                        <span style={{ color: 'var(--border-medium)' }}>·</span>
                        <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                          {project.relatedProjects.length} props
                        </span>
                      </>
                    )}
                  </div>

                  <div
                    className="flex items-center gap-2 text-sm font-medium transition-all duration-200 group-hover:gap-3"
                    style={{ color: 'var(--accent)' }}
                  >
                    Explore
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Right — image, natural aspect ratio, no crop */}
            <div
              className="flex-1 flex items-center justify-center order-1 sm:order-2 overflow-hidden"
              style={{
                background: '#040408',
                borderLeft: '1px solid var(--border-subtle)',
                minHeight: '200px',
              }}
            >
              <img
                src={project.thumbnail}
                alt={project.title}
                className="max-w-full max-h-[40vh] sm:max-h-[70vh] w-auto h-auto transition-transform duration-700 group-hover:scale-[1.03]"
                style={{ display: 'block' }}
              />
            </div>
          </div>
        </Link>
        </div>
      </motion.div>
    );
  }

  // ── Default / grid card ────────────────────────────────────────────────────
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: 'easeOut' }}
      className="group relative"
    >
      <div
        ref={tiltRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transform: tiltTransform, transition: tiltTransition, transformStyle: 'preserve-3d', willChange: 'transform' }}
      >
      <Link href={`/project/${project.id}`}>
        <div
          className={`relative overflow-hidden rounded-xl bg-zinc-900 cursor-pointer ${
            featured ? 'aspect-[16/9]' : 'aspect-[4/3]'
          }`}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle at ${highlight.x}% ${highlight.y}%, rgba(139,92,246,0.22) 0%, rgba(255,255,255,0.04) 45%, transparent 70%)`,
              opacity: highlight.visible ? 1 : 0,
              transition: 'opacity 0.25s ease',
              pointerEvents: 'none',
              zIndex: 10,
              borderRadius: 'inherit',
            }}
          />
          <div
            className="absolute inset-0 bg-contain bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-105"
            style={{
              backgroundImage: `url(${project.thumbnail})`,
              backgroundColor: '#08080e',
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {project.modelPath && (
            <div className="absolute top-3 right-3 backdrop-blur-sm border border-white/20 text-white/90 text-[10px] px-2 py-1 rounded-md font-mono tracking-widest">
              3D
            </div>
          )}

          <div
            className="absolute top-3 left-3 backdrop-blur-sm border text-xs px-2 py-1 rounded-md font-medium capitalize"
            style={{
              borderColor: 'color-mix(in srgb, var(--accent) 40%, transparent)',
              color: 'var(--accent)',
              background: 'transparent',
            }}
          >
            {project.category}
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <h3
              className={`text-white font-bold leading-tight tracking-tight ${
                featured ? 'text-2xl' : 'text-lg'
              }`}
            >
              {project.title}
            </h3>
            <p className="text-white/75 text-sm mt-1.5 leading-snug line-clamp-2">
              {project.description}
            </p>
            <div className="flex gap-1.5 mt-2.5 flex-wrap">
              {project.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="text-white/40 text-xs font-mono">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-0 h-px w-full" style={{ background: 'var(--border-subtle)' }} />

        <div className="mt-3 px-1">
          <h3 className={`text-zinc-100 font-medium ${featured ? 'text-base' : 'text-sm'}`}>
            {project.title}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-zinc-500 text-xs">{project.year}</span>
            <span className="text-zinc-700 text-xs">·</span>
            <span className="text-zinc-500 text-xs">{project.software[0]}</span>
          </div>
        </div>
      </Link>
      </div>
    </motion.div>
  );
}
