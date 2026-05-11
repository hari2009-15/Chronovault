import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface GlitchTransitionProps {
  onComplete: () => void;
}

export function GlitchTransition({ onComplete }: GlitchTransitionProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 600);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] bg-background pointer-events-none overflow-hidden"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, delay: 0.4 }}
      >
        <div className="absolute inset-0 opacity-50 mix-blend-difference bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNmZmYiLz48cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIi8+PC9zdmc+')] z-10" />
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute left-0 right-0 bg-background mix-blend-exclusion"
            style={{
              top: `${(i / 15) * 100}%`,
              height: `${100 / 15}%`,
              boxShadow: `inset 0 0 0 1px ${i % 2 === 0 ? 'red' : 'blue'}`,
            }}
            animate={{
              x: [(Math.random() - 0.5) * 50, (Math.random() - 0.5) * 50, 0],
              opacity: [1, 0.8, 1]
            }}
            transition={{ duration: 0.4, times: [0, 0.5, 1], ease: "steps(3)" }}
          />
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
