'use client';

import { useViewerStore } from '@/store/viewerStore';

export default function ViewerToolbar() {
  const { requestCameraReset, requestScreenshot } = useViewerStore();

  return (
    <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-2">
      <button
        onClick={requestCameraReset}
        title="Reset camera"
        className="w-8 h-8 flex items-center justify-center rounded-lg bg-zinc-900/90 backdrop-blur-md border border-white/10 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-all duration-150"
      >
        {/* Home / reset icon */}
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M7 1.5L1.5 6H3v5.5h3V9h2v2.5h3V6h1.5L7 1.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" fill="none" />
        </svg>
      </button>

      <button
        onClick={requestScreenshot}
        title="Save screenshot"
        className="w-8 h-8 flex items-center justify-center rounded-lg bg-zinc-900/90 backdrop-blur-md border border-white/10 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-all duration-150"
      >
        {/* Camera icon */}
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <rect x="1" y="3.5" width="12" height="8.5" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="7" cy="7.5" r="2" stroke="currentColor" strokeWidth="1.2" />
          <path d="M5 3.5l.8-1.5h2.4l.8 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
