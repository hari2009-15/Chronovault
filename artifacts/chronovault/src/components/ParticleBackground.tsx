import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  drift: number;
}

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gridCanvasRef = useRef<HTMLCanvasElement>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [sparks, setSparks] = useState<Array<{ id: number; x: number; y: number; hue: number }>>([]);
  const frameRef = useRef<number>(0);
  const gridOffsetRef = useRef(0);

  // Floating particles
  useEffect(() => {
    const count = 70;
    setParticles(Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 110,
      size: Math.random() * 2.5 + 0.8,
      speed: Math.random() * 0.3 + 0.08,
      opacity: Math.random() * 0.45 + 0.08,
      drift: (Math.random() - 0.5) * 0.06,
    })));
  }, []);

  useEffect(() => {
    let raf: number;
    const step = () => {
      setParticles(prev => prev.map(p => ({
        ...p,
        y: p.y - p.speed < -5 ? 105 : p.y - p.speed,
        x: ((p.x + p.drift + 100) % 100),
      })));
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Digital rain canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);
    const cols = Math.floor(canvas.width / 22);
    const drops = Array(cols).fill(1);
    const id = setInterval(() => {
      ctx.fillStyle = 'rgba(0,0,0,0.04)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = '14px "Share Tech Mono", monospace';
      for (let i = 0; i < drops.length; i++) {
        const bright = Math.random() > 0.92;
        ctx.fillStyle = bright ? 'rgba(246,196,17,0.8)' : 'rgba(246,196,17,0.18)';
        ctx.fillText(Math.floor(Math.random() * 16).toString(16).toUpperCase(), i * 22, drops[i] * 22);
        if (drops[i] * 22 > canvas.height && Math.random() > 0.97) drops[i] = 0;
        drops[i]++;
      }
    }, 50);
    return () => { window.removeEventListener('resize', resize); clearInterval(id); };
  }, []);

  // Animated perspective grid
  useEffect(() => {
    const canvas = gridCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const W = canvas.width;
      const H = canvas.height;
      const horizon = H * 0.55;
      const vp = { x: W / 2, y: horizon };
      const offset = (gridOffsetRef.current % 80) / 80;

      ctx.strokeStyle = 'rgba(246,196,17,0.07)';
      ctx.lineWidth = 1;

      // Horizontal lines receding to horizon
      const lines = 18;
      for (let i = 0; i <= lines; i++) {
        const t = (i + offset) / lines;
        const ease = Math.pow(t, 2.2);
        const y = horizon + ease * (H - horizon);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.globalAlpha = ease * 0.6;
        ctx.stroke();
      }

      // Vertical lines radiating from vanishing point
      const vLines = 20;
      for (let i = 0; i <= vLines; i++) {
        const x = (i / vLines) * W;
        ctx.beginPath();
        ctx.moveTo(vp.x, vp.y);
        ctx.lineTo(x, H);
        ctx.globalAlpha = 0.06 + Math.abs(0.5 - i / vLines) * 0.05;
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      gridOffsetRef.current += 0.4;
      frameRef.current = requestAnimationFrame(draw);
    };
    frameRef.current = requestAnimationFrame(draw);
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  // Periodic sparks
  useEffect(() => {
    const id = setInterval(() => {
      setSparks(prev => [
        ...prev.slice(-8),
        { id: Date.now(), x: Math.random() * 100, y: Math.random() * 100, hue: Math.random() > 0.7 ? 359 : 47 },
      ]);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Perspective grid */}
      <canvas ref={gridCanvasRef} className="absolute inset-0" />

      {/* Floating particles */}
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}vw`,
            top: `${p.y}vh`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            background: '#f6c411',
            boxShadow: `0 0 ${p.size * 3}px rgba(246,196,17,0.7)`,
          }}
        />
      ))}

      {/* Digital rain */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-[0.55]" />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.65) 100%)' }}
      />

      {/* Sparks */}
      <AnimatePresence>
        {sparks.map(s => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, scale: 0, width: 4, height: 4 }}
            animate={{ opacity: [0, 1, 0.6, 0], scale: [0, 1.5, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
            className="absolute rounded-full"
            style={{
              left: `${s.x}vw`,
              top: `${s.y}vh`,
              width: 5,
              height: 5,
              background: s.hue === 47 ? '#f6c411' : '#f33538',
              boxShadow: `0 0 12px 3px ${s.hue === 47 ? 'rgba(246,196,17,0.8)' : 'rgba(243,53,56,0.8)'}`,
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
