'use client';

import { useViewerStore } from '@/store/viewerStore';

/** Smooth normals: curved arc suggesting interpolated shading */
const SoftIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2 10 Q4 3 7 2 Q10 1 12 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    <path d="M2 10 Q5 11 7 10 Q9 9 12 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    <path d="M4.5 5.5 Q7 4.5 9.5 6.5" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.5" />
  </svg>
);

/** Flat normals: faceted diamond suggesting per-face shading */
const HardIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <polygon points="7,1.5 12.5,5.5 10,12.5 4,12.5 1.5,5.5" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" fill="none" />
    <line x1="7" y1="1.5" x2="12.5" y2="5.5" stroke="currentColor" strokeWidth="0.7" opacity="0.4" />
    <line x1="7" y1="1.5" x2="1.5" y2="5.5" stroke="currentColor" strokeWidth="0.7" opacity="0.4" />
    <line x1="7" y1="1.5" x2="7" y2="12.5" stroke="currentColor" strokeWidth="0.7" opacity="0.4" />
  </svg>
);

export default function ViewerToolbar() {
  const { requestCameraReset, requestScreenshot, shadingMode, setShadingMode } = useViewerStore();

  const isSoft = shadingMode === 'soft';

  return (
    <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-2">
      {/* Shading mode toggle */}
      <button
        onClick={() => setShadingMode(isSoft ? 'hard' : 'soft')}
        title={isSoft ? 'Switch to hard shading' : 'Switch to soft shading'}
        className="w-8 h-8 flex items-center justify-center rounded-lg bg-zinc-900/90 backdrop-blur-md border transition-all duration-150"
        style={isSoft
          ? { borderColor: 'var(--accent)', color: 'var(--accent)' }
          : { borderColor: 'rgba(255,255,255,0.1)', color: 'rgb(161,161,170)' }
        }
      >
        {isSoft ? <SoftIcon /> : <HardIcon />}
      </button>

      <button
        onClick={requestCameraReset}
        title="Reset camera"
        className="w-8 h-8 flex items-center justify-center rounded-lg bg-zinc-900/90 backdrop-blur-md border border-white/10 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-all duration-150"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M7 1.5L1.5 6H3v5.5h3V9h2v2.5h3V6h1.5L7 1.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" fill="none" />
        </svg>
      </button>

      <button
        onClick={requestScreenshot}
        title="Save screenshot"
        className="w-8 h-8 flex items-center justify-center rounded-lg bg-zinc-900/90 backdrop-blur-md border border-white/10 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-all duration-150"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <rect x="1" y="3.5" width="12" height="8.5" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="7" cy="7.5" r="2" stroke="currentColor" strokeWidth="1.2" />
          <path d="M5 3.5l.8-1.5h2.4l.8 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
