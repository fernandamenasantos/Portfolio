'use client';

import { useViewerStore } from '@/store/viewerStore';

/** Compact number formatting: 12480 → "12.4k", 980 → "980" */
function compact(n: number): string {
  if (n >= 1000) {
    const k = n / 1000;
    return `${k >= 100 ? Math.round(k) : k.toFixed(1)}k`;
  }
  return String(n);
}

/**
 * Live geometry budget read straight off the loaded GLB — tri/vert/material/mesh
 * counts. Surfaces the "game-ready / optimized for real-time" story that studios
 * screen for, without any manual data entry.
 */
export default function ModelStatsPanel() {
  const { modelStats } = useViewerStore();
  if (!modelStats) return null;

  const items = [
    { label: 'Tris', value: compact(modelStats.triangles) },
    { label: 'Verts', value: compact(modelStats.vertices) },
    { label: 'Materials', value: String(modelStats.materials) },
    { label: 'Meshes', value: String(modelStats.meshes) },
  ];

  return (
    <div className="absolute top-4 left-4 z-20 flex flex-col rounded-lg bg-zinc-900/85 backdrop-blur-md border border-white/10 overflow-hidden">
      <div
        className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest"
        style={{ color: 'var(--text-muted)', borderBottom: '1px solid var(--border-subtle)' }}
      >
        Geometry
      </div>
      <div className="flex">
        {items.map((item, i) => (
          <div
            key={item.label}
            className={`px-3 py-2${i > 0 ? ' border-l border-white/5' : ''}`}
          >
            <p className="text-sm font-semibold leading-none" style={{ color: 'var(--text-primary)' }}>
              {item.value}
            </p>
            <p className="text-[10px] font-mono mt-1 uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
