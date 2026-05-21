'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Project } from '@/types';

interface Props {
  project: Project;
  index: number;
  featured?: boolean;
  variant?: 'default' | 'hero';
}

export default function ProjectCard({ project, index, featured = false, variant = 'default' }: Props) {
  if (variant === 'hero') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="group relative"
      >
        <Link href={`/project/${project.id}`}>
          <div
            className="relative overflow-hidden rounded-2xl cursor-pointer aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]"
            style={{ background: '#0d0d14' }}
          >
            {/* Thumbnail */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${project.thumbnail})` }}
            />

            {/* Always-visible gradient at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Hover: violet border glow */}
            <div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{ boxShadow: 'inset 0 0 0 1.5px rgba(139,92,246,0.5)' }}
            />

            {/* Top-left: category badge */}
            <div
              className="absolute top-4 left-4 backdrop-blur-sm border text-xs px-2.5 py-1 rounded-lg font-medium capitalize"
              style={{
                borderColor: 'color-mix(in srgb, var(--accent) 40%, transparent)',
                color: 'var(--accent)',
                background: 'rgba(0,0,0,0.4)',
              }}
            >
              {project.category}
            </div>

            {/* Top-right: 3D or Props badge */}
            {project.modelPath && (
              <div className="absolute top-4 right-4 backdrop-blur-sm border border-white/20 text-white/80 text-[10px] px-2 py-1 rounded-md font-mono tracking-widest">
                3D
              </div>
            )}
            {!project.modelPath && project.relatedProjects && project.relatedProjects.length > 0 && (
              <div className="absolute top-4 right-4 backdrop-blur-sm border border-white/20 text-white/80 text-[10px] px-2 py-1 rounded-md font-mono tracking-widest">
                {project.relatedProjects.length} props
              </div>
            )}

            {/* Bottom info — always visible */}
            <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
              <div>
                <p
                  className="text-white/50 text-xs font-mono tracking-widest uppercase mb-2"
                >
                  Featured Work
                </p>
                <h2
                  className="text-white font-bold leading-tight tracking-tight"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)',
                  }}
                >
                  {project.title}
                </h2>
                <p className="text-white/60 text-sm mt-2 max-w-lg leading-snug line-clamp-2 hidden sm:block">
                  {project.description}
                </p>
                <div className="flex gap-2 mt-3 flex-wrap">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="text-white/35 text-xs font-mono">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA arrow */}
              <div
                className="shrink-0 ml-6 w-11 h-11 rounded-full flex items-center justify-center border border-white/20 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                style={{ background: 'var(--accent)' }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        </Link>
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
      <Link href={`/project/${project.id}`}>
        <div
          className={`relative overflow-hidden rounded-xl bg-zinc-900 cursor-pointer ${
            featured ? 'aspect-[16/9]' : 'aspect-[4/3]'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
            style={{
              backgroundImage: `url(${project.thumbnail})`,
              backgroundColor: '#1a1a2e',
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
    </motion.div>
  );
}
