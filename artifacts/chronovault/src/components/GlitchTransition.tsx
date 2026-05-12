import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface GlitchTransitionProps {
  onComplete: () => void;
  label?: string;
}

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function GlitchTransition({ onComplete, label }: GlitchTransitionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<'in' | 'hold' | 'out'>('in');

  // Canvas glitch effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const W = canvas.width;
    const H = canvas.height;
    let frame = 0;
    let rafId: number;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      const intensity = phase === 'in' ? Math.min(1, frame / 8) : Math.max(0, 1 - (frame - 12) / 8);

      // Dark base
      ctx.fillStyle = `rgba(6, 14, 17, ${0.92 * intensity})`;
      ctx.fillRect(0, 0, W, H);

      // Horizontal tear slices
      const sliceCount = randomInt(6, 14);
      for (let s = 0; s < sliceCount; s++) {
        const y = Math.random() * H;
        const h = randomInt(2, Math.floor(H / 10));
        const shift = (Math.random() - 0.5) * 80 * intensity;

        // Red channel
        ctx.fillStyle = `rgba(243,53,56,${0.25 * intensity})`;
        ctx.fillRect(shift + 4, y, W, h);

        // Blue channel
        ctx.fillStyle = `rgba(30,120,255,${0.2 * intensity})`;
        ctx.fillRect(shift - 4, y, W, h);

        // Green overlay
        ctx.fillStyle = `rgba(246,196,17,${0.06 * intensity})`;
        ctx.fillRect(shift, y, W, h);
      }

      // Scanline noise
      for (let n = 0; n < 120; n++) {
        const y = Math.random() * H;
        const w = randomInt(20, W / 2);
        const x = Math.random() * (W - w);
        ctx.fillStyle = `rgba(246,196,17,${Math.random() * 0.08 * intensity})`;
        ctx.fillRect(x, y, w, 1);
      }

      // Vertical bars
      const bars = randomInt(0, 3);
      for (let b = 0; b < bars; b++) {
        const x = Math.random() * W;
        const bw = randomInt(2, 8);
        ctx.fillStyle = `rgba(246,196,17,${0.12 * intensity})`;
        ctx.fillRect(x, 0, bw, H);
      }

      frame++;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [phase]);

  // Phase timeline
  useEffect(() => {
    const t1 = setTimeout(() => setPhase('hold'), 220);
    const t2 = setTimeout(() => setPhase('out'), 550);
    const t3 = setTimeout(() => onComplete(), 900);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[200] pointer-events-none overflow-hidden">
      {/* Flash */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0.9 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.12, ease: 'easeOut' }}
        style={{ background: 'white' }}
      />

      {/* Glitch canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Horizontal slice tears */}
      {Array.from({ length: 18 }).map((_, i) => {
        const sliceH = 100 / 18;
        const offset = (Math.random() - 0.5) * 60;
        return (
          <motion.div
            key={i}
            className="absolute left-0 right-0"
            style={{ top: `${i * sliceH}%`, height: `${sliceH}%`, overflow: 'hidden' }}
            animate={{
              x: [offset, -offset * 0.5, offset * 0.3, 0],
              opacity: [1, 0.8, 0.6, 0],
            }}
            transition={{
              duration: 0.7,
              times: [0, 0.3, 0.6, 1],
              ease: 'linear',
              delay: Math.random() * 0.1,
            }}
          >
            <div
              className="w-full h-full"
              style={{
                background: i % 3 === 0
                  ? 'rgba(243,53,56,0.06)'
                  : i % 3 === 1
                  ? 'rgba(30,120,255,0.05)'
                  : 'rgba(246,196,17,0.04)',
              }}
            />
          </motion.div>
        );
      })}

      {/* Label text */}
      {label && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ duration: 0.8, times: [0, 0.2, 0.7, 1] }}
        >
          <div
            className="text-sm tracking-[0.4em] font-bold px-6 py-2"
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              color: '#f6c411',
              textShadow: '0 0 20px rgba(246,196,17,0.9)',
              border: '1px solid rgba(246,196,17,0.3)',
              background: 'rgba(6,14,17,0.8)',
            }}
          >
            {label}
          </div>
        </motion.div>
      )}
    </div>
  );
}
