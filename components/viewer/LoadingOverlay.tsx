'use client';

import { useProgress } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  visible: boolean;
}

export default function LoadingOverlay({ visible }: Props) {
  const { progress } = useProgress();
  const pct = Math.round(progress);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 z-30 flex items-center justify-center bg-zinc-950"
        >
          <div className="flex flex-col items-center gap-5 w-48">
            {/* Progress bar track */}
            <div className="w-full h-0.5 bg-zinc-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-violet-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ ease: 'linear', duration: 0.2 }}
              />
            </div>

            {/* Percentage + label */}
            <div className="flex items-baseline gap-2">
              <span className="text-violet-400 text-xl font-mono font-semibold tabular-nums">
                {pct}
              </span>
              <span className="text-zinc-500 text-sm font-mono">%</span>
              <span className="text-zinc-600 text-xs ml-1 tracking-wider">loading…</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
