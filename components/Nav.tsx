'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="shrink-0 flex items-center justify-between px-4 sm:px-6 h-14 border-b border-white/5 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-50">
      <Link
        href="/"
        className="text-lg font-bold text-white tracking-tight hover:opacity-80 transition-opacity"
      >
        Fer<span className="text-violet-400">.</span>
      </Link>

      <div className="flex items-center gap-2 sm:gap-4">
        <NavPill href="/films" label="Films" active={pathname === '/films'} />
        <NavPill href="/about" label="About" active={pathname === '/about'} />

        <a
          href="https://www.linkedin.com/in/fernanda-mena-santos-83470337b"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-400 hover:text-violet-400 transition-colors p-1.5"
          aria-label="LinkedIn"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
        </a>

        <a
          href="mailto:0243868@up.edu.mx"
          className="text-zinc-400 hover:text-violet-400 transition-colors p-1.5"
          aria-label="Send email"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        </a>
      </div>
    </nav>
  );
}

// Pill button, same style as the gallery filter pills
function NavPill({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      className="px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200"
      style={active
        ? { background: 'var(--accent)', border: '1px solid var(--accent-dim)', color: 'var(--text-primary)', boxShadow: '0 0 12px rgba(139,92,246,0.35)' }
        : { background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.35)', color: 'var(--accent)' }
      }
      onMouseEnter={(e) => { if (!active) { e.currentTarget.style.background = 'rgba(139,92,246,0.22)'; e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.boxShadow = '0 0 12px rgba(139,92,246,0.25)'; } }}
      onMouseLeave={(e) => { if (!active) { e.currentTarget.style.background = 'rgba(139,92,246,0.12)'; e.currentTarget.style.borderColor = 'rgba(139,92,246,0.35)'; e.currentTarget.style.boxShadow = 'none'; } }}
    >
      {label}
    </Link>
  );
}
