import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function ParticleBackground() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; speed: number; opacity: number }>>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [sparks, setSparks] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    // Layer 1: Floating particles
    const particleCount = 100;
    const newParticles = Array.from({ length: particleCount }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.5 + 0.1
    }));
    setParticles(newParticles);

    let animationFrame: number;
    const animate = () => {
      setParticles(prev => prev.map(p => ({
        ...p,
        y: p.y - p.speed < -10 ? 110 : p.y - p.speed,
        x: p.x + Math.sin(p.y * 0.1) * 0.1
      })));
      animationFrame = requestAnimationFrame(animate);
    };
    
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  useEffect(() => {
    // Layer 3: Digital rain
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const columns = Math.floor(canvas.width / 20);
    const drops = Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = '#f6c411';
      ctx.font = '15px monospace';
      
      for (let i = 0; i < drops.length; i++) {
        const text = Math.floor(Math.random() * 16).toString(16).toUpperCase();
        ctx.fillText(text, i * 20, drops[i] * 20);
        
        if (drops[i] * 20 > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const rainInterval = setInterval(draw, 33);

    return () => {
      window.removeEventListener('resize', resize);
      clearInterval(rainInterval);
    };
  }, []);

  useEffect(() => {
    // Layer 4: Sparks
    const interval = setInterval(() => {
      setSparks(prev => {
        const newSpark = {
          id: Date.now(),
          x: Math.random() * 100,
          y: Math.random() * 100
        };
        return [...prev.slice(-10), newSpark];
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Layer 1: Floating particles */}
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute bg-primary rounded-full blur-[1px]"
          style={{
            left: `${p.x}vw`,
            top: `${p.y}vh`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            boxShadow: `0 0 ${p.size * 2}px hsl(var(--primary))`
          }}
        />
      ))}

      {/* Layer 2: Handled by .scanline in CSS, adding one more specific here */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(246,196,17,0.2)_1px,transparent_2px)] bg-[length:100%_4px] opacity-10 animate-[scanline_10s_linear_infinite]" />

      {/* Layer 3: Digital Rain */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-[0.04]" />

      {/* Layer 4: Sparks */}
      <AnimatePresence>
        {sparks.map(s => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 2 }}
            transition={{ duration: 1 }}
            className="absolute bg-primary rounded-full w-2 h-2"
            style={{
              left: `${s.x}vw`,
              top: `${s.y}vh`,
              boxShadow: '0 0 10px 2px hsl(var(--primary))'
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
