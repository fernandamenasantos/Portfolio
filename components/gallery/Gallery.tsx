'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectCard from './ProjectCard';
import { getProjectsByCategory } from '@/data/projects';
import { Category } from '@/types';
import { CATEGORIES, getFilterPillStyle } from './filterStyles';

export { CATEGORIES, getFilterPillStyle };

function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const allProjects = getProjectsByCategory(activeCategory);

  const isAll = activeCategory === 'all';
  const heroProject = isAll && allProjects.length > 0 ? allProjects[0] : null;
  const gridProjects = isAll ? allProjects.slice(1) : allProjects;

  return (
    <div
      className="min-h-screen px-6 pb-20 relative"
      style={{
        background:
          'radial-gradient(ellipse 100% 50% at 50% 0%, rgba(139,92,246,0.15) 0%, rgba(139,92,246,0.05) 45%, var(--bg-base) 70%)',
      }}
    >
      <div className="max-w-7xl mx-auto pt-16 pb-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1
            className="font-bold leading-none tracking-tight"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3rem, 6vw, 5rem)',
            }}
          >
            <span style={{ color: 'var(--text-primary)' }}>Fernanda</span>
            <br />
            <span style={{ color: 'var(--text-primary)' }}>Mena</span>
            <span
              style={{
                color: 'var(--accent)',
                textShadow: '0 0 30px rgba(139,92,246,0.6), 0 0 60px rgba(139,92,246,0.3)',
              }}
            >
              .
            </span>
          </h1>

          <div className="mt-4 flex items-center gap-3">
            <div className="h-0.5 w-10" style={{ background: 'var(--accent)', opacity: 0.8 }} />
            <p
              className="text-sm tracking-widest uppercase"
              style={{
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.25em',
              }}
            >
              3D Artist &amp; World Builder
            </p>
          </div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Hero card — only when showing "All" */}
        <AnimatePresence mode="wait">
          {heroProject && (
            <motion.div
              key="hero"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="mb-10"
            >
              <ProjectCard project={heroProject} index={0} variant="hero" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                style={getFilterPillStyle(isActive)}
                className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200"
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {gridProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {allProjects.length === 0 && (
          <p className="text-center py-20" style={{ color: 'var(--text-muted)' }}>
            No projects in this category yet.
          </p>
        )}
      </div>
    </div>
  );
}

export default Gallery;
