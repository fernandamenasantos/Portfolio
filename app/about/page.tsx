import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About · Fer',
  description: 'Diseñadora 3D especializada en personajes, ambientes y props.',
};

export default function AboutPage() {
  return (
    <div className="flex-1 bg-zinc-950 px-6 py-16">
      <div className="max-w-xl mx-auto">
        <h1 className="text-4xl font-bold text-white tracking-tight">
          Fernanda<span className="text-violet-400">.</span>
        </h1>
        <p className="text-violet-400 text-sm font-mono mt-2 tracking-wide">
          3D Artist · Character &amp; Environment Design
        </p>

        <div className="mt-10 space-y-4 text-zinc-400 text-sm leading-relaxed">
          <p>
            Diseñadora 3D con enfoque en modelado de personajes, escenarios y props.
            Trabajo con materiales PBR y pipelines de producción orientados a la narrativa visual.
          </p>
          <p>
            Utilizo Blender como herramienta principal, con interés en crear piezas
            que cuenten historias a través del detalle y la atmósfera.
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/5 pt-8">
          <a
            href="mailto:0243868@up.edu.mx"
            className="flex items-center gap-3 text-zinc-400 hover:text-violet-400 transition-colors group"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <span className="text-sm">0243868@up.edu.mx</span>
          </a>

          <a
            href="https://www.linkedin.com/in/fernanda-mena-santos-83470337b"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-zinc-400 hover:text-violet-400 transition-colors"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="shrink-0"
            >
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            <span className="text-sm">linkedin.com/in/fernanda-mena-santos</span>
          </a>
        </div>
      </div>
    </div>
  );
}
