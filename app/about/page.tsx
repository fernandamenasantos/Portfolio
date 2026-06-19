'use client';

import { motion } from 'framer-motion';

const SKILLS = ['Blender', 'Maya', 'Unity', 'PBR Texturing', 'Stylized Art', 'Hard-Surface', 'Environment Art', 'Props', 'Game-Ready Assets', 'Real-Time', '3D Modeling'];

const up = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] as const },
});

function ContactCard({ href, target, label, sub, icon }: {
  href: string;
  target?: string;
  label: string;
  sub: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={target}
      rel={target ? 'noopener noreferrer' : undefined}
      className="group flex items-center gap-4 p-4 rounded-xl transition-all duration-200"
      style={{ border: '1px solid var(--border-medium)', background: 'rgba(255,255,255,0.02)' }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--accent)';
        e.currentTarget.style.background = 'var(--accent-glow)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border-medium)';
        e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
      }}
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: 'rgba(139,92,246,0.15)' }}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
          {label}
        </p>
        <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
          {sub}
        </p>
      </div>
      <svg
        className="ml-auto shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
        width="14" height="14" viewBox="0 0 14 14" fill="none"
      >
        <path d="M3 7h8M8 4l3 3-3 3" stroke="var(--accent)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}

export default function AboutPage() {
  return (
    <div
      className="flex-1 px-6 pb-24 relative"
      style={{
        background:
          'radial-gradient(ellipse 100% 50% at 50% 0%, rgba(139,92,246,0.15) 0%, rgba(139,92,246,0.05) 45%, var(--bg-base) 70%)',
      }}
    >
      <div className="max-w-2xl mx-auto pt-16">

        {/* ── Header ── */}
        <motion.div {...up(0)}>
          <h1
            className="font-bold leading-none tracking-tight"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3rem, 7vw, 4.5rem)',
              color: 'var(--text-primary)',
            }}
          >
            Fernanda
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
              className="text-sm uppercase tracking-widest"
              style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', letterSpacing: '0.25em' }}
            >
              3D Artist &amp; World Builder
            </p>
          </div>
        </motion.div>

        {/* ── Bio ── */}
        <motion.div {...up(0.12)} className="mt-12 space-y-5">
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            3D artist focused on stylized props, environments and characters for games.
            I build game-ready assets with PBR materials and production pipelines geared
            toward real-time rendering and visual storytelling.
          </p>
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            I work primarily in Blender and Maya, combining hard-surface and organic
            modeling to create pieces that tell a story through detail and atmosphere.
          </p>
        </motion.div>

        {/* ── Skills ── */}
        <motion.div {...up(0.22)} className="mt-12">
          <p
            className="text-xs uppercase tracking-widest mb-4"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}
          >
            Tools &amp; Specialties
          </p>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-full text-xs font-medium"
                style={{
                  border: '1px solid var(--border-medium)',
                  color: 'var(--text-secondary)',
                  background: 'rgba(139,92,246,0.06)',
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ── Contact ── */}
        <motion.div
          {...up(0.32)}
          className="mt-12 pt-8"
          style={{ borderTop: '1px solid var(--border-subtle)' }}
        >
          <p
            className="text-xs uppercase tracking-widest mb-4"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}
          >
            Contact
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <ContactCard
              href="mailto:0243868@up.edu.mx"
              label="Email"
              sub="0243868@up.edu.mx"
              icon={
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              }
            />
            <ContactCard
              href="https://www.linkedin.com/in/fernanda-mena-santos-83470337b"
              target="_blank"
              label="LinkedIn"
              sub="Fernanda Mena Santos"
              icon={
                <svg width="15" height="15" viewBox="0 0 24 24" fill="var(--accent)">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              }
            />
          </div>
        </motion.div>

      </div>
    </div>
  );
}
