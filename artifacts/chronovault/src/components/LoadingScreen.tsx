import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CHECKS = [
  "SCANNING VAULT SIGNATURES",
  "LOADING ENCRYPTION KEYS",
  "CALIBRATING VAULT SENSORS",
  "VERIFYING AGENT CLEARANCE",
  "INITIALIZING GLITCH PROTOCOL",
  "BYPASSING SECURITY LAYER 7",
  "CHRONOVAULT CORE READY",
];

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gridRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);
  const [checkIdx, setCheckIdx] = useState(0);
  const [completedChecks, setCompletedChecks] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const gridOffset = useRef(0);
  const rafRef = useRef<number>(0);

  // Digital rain canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);
    const cols = Math.floor(canvas.width / 20);
    const drops = Array(cols).fill(1).map(() => Math.random() * -50);
    const id = setInterval(() => {
      ctx.fillStyle = 'rgba(0,0,0,0.06)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = '13px "Share Tech Mono", monospace';
      for (let i = 0; i < drops.length; i++) {
        const bright = Math.random() > 0.93;
        ctx.fillStyle = bright ? 'rgba(246,196,17,0.9)' : 'rgba(246,196,17,0.22)';
        ctx.fillText(Math.floor(Math.random() * 16).toString(16).toUpperCase(), i * 20, drops[i] * 20);
        if (drops[i] * 20 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    }, 45);
    return () => { window.removeEventListener('resize', resize); clearInterval(id); };
  }, []);

  // Perspective grid
  useEffect(() => {
    const canvas = gridRef.current;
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
      const horizon = H * 0.5;
      const offset = (gridOffset.current % 80) / 80;
      ctx.strokeStyle = 'rgba(246,196,17,0.09)';
      ctx.lineWidth = 1;
      const lines = 20;
      for (let i = 0; i <= lines; i++) {
        const t = (i + offset) / lines;
        const ease = Math.pow(t, 2);
        const y = horizon + ease * (H - horizon);
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y);
        ctx.globalAlpha = ease * 0.7; ctx.stroke();
      }
      const vLines = 22;
      for (let i = 0; i <= vLines; i++) {
        const x = (i / vLines) * W;
        ctx.beginPath();
        ctx.moveTo(W / 2, horizon);
        ctx.lineTo(x, H);
        ctx.globalAlpha = 0.07; ctx.stroke();
      }
      ctx.globalAlpha = 1;
      gridOffset.current += 0.5;
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(rafRef.current); };
  }, []);

  // Progress + system checks
  useEffect(() => {
    const totalDuration = 3200;
    const start = Date.now();

    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - start;
      const p = Math.min(100, Math.floor((elapsed / totalDuration) * 100));
      setProgress(p);
      if (p >= 100) {
        clearInterval(progressInterval);
        setDone(true);
        setTimeout(onComplete, 500);
      }
    }, 30);

    let ci = 0;
    const checkInterval = setInterval(() => {
      if (ci < CHECKS.length) {
        setCompletedChecks(prev => [...prev, CHECKS[ci]]);
        setCheckIdx(ci + 1);
        ci++;
      } else {
        clearInterval(checkInterval);
      }
    }, totalDuration / (CHECKS.length + 0.5));

    return () => { clearInterval(progressInterval); clearInterval(checkInterval); };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
      style={{ background: '#060e11' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Perspective grid */}
      <canvas ref={gridRef} className="absolute inset-0" />
      {/* Digital rain */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-60" />
      {/* Vignette */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.75) 100%)' }} />

      <div className="relative z-10 w-full max-w-lg px-8 flex flex-col items-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <div
            className="text-5xl md:text-7xl font-bold tracking-widest mb-2"
            style={{
              fontFamily: "'Rajdhani', sans-serif",
              color: '#f6c411',
              textShadow: '0 0 30px rgba(246,196,17,0.8), 0 0 60px rgba(246,196,17,0.3)',
            }}
          >
            CHRONOVAULT
          </div>
          <div
            className="text-xs tracking-[0.4em] opacity-60"
            style={{ fontFamily: "'Share Tech Mono', monospace", color: '#d3d8dc' }}
          >
            CLASSIFIED VAULT ACCESS SYSTEM
          </div>
        </motion.div>

        {/* System check log */}
        <div className="w-full mb-8 space-y-1 min-h-[168px]">
          <AnimatePresence>
            {completedChecks.map((check, i) => (
              <motion.div
                key={check}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: i === completedChecks.length - 1 ? 1 : 0.4, x: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-3"
                style={{ fontFamily: "'Share Tech Mono', monospace" }}
              >
                <span style={{ color: '#f6c411', fontSize: 11 }}>{'>'}</span>
                <span style={{ color: i === completedChecks.length - 1 ? '#f6c411' : '#8a9ba8', fontSize: 11, letterSpacing: '0.08em' }}>
                  {check}
                </span>
                <span style={{ color: '#22c55e', fontSize: 11, marginLeft: 'auto' }}>OK</span>
              </motion.div>
            ))}
          </AnimatePresence>
          {!done && checkIdx < CHECKS.length && (
            <motion.div
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 0.7 }}
              className="flex items-center gap-3"
              style={{ fontFamily: "'Share Tech Mono', monospace" }}
            >
              <span style={{ color: '#f6c411', fontSize: 11 }}>{'>'}</span>
              <span style={{ color: '#f6c411', fontSize: 11, letterSpacing: '0.08em' }}>
                {CHECKS[checkIdx]}...
              </span>
            </motion.div>
          )}
        </div>

        {/* Progress bar */}
        <div className="w-full">
          <div className="flex justify-between mb-2" style={{ fontFamily: "'Share Tech Mono', monospace" }}>
            <span style={{ color: '#8a9ba8', fontSize: 10, letterSpacing: '0.15em' }}>SYSTEM LOAD</span>
            <motion.span
              style={{ color: '#f6c411', fontSize: 10, letterSpacing: '0.1em' }}
            >
              {progress}%
            </motion.span>
          </div>
          <div
            className="w-full h-2 rounded-sm overflow-hidden"
            style={{ background: 'rgba(246,196,17,0.1)', border: '1px solid rgba(246,196,17,0.2)' }}
          >
            <motion.div
              className="h-full rounded-sm"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, rgba(246,196,17,0.6), #f6c411)',
                boxShadow: '0 0 10px rgba(246,196,17,0.6)',
                transition: 'width 0.05s linear',
              }}
            />
          </div>
          {/* Segmented ticks */}
          <div className="flex justify-between mt-1">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: 2,
                  height: 4,
                  background: progress >= (i + 1) * 10 ? 'rgba(246,196,17,0.8)' : 'rgba(246,196,17,0.15)',
                }}
              />
            ))}
          </div>
        </div>

        {done && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0, 1] }}
            transition={{ duration: 0.4 }}
            className="mt-6 text-xs tracking-[0.3em]"
            style={{ fontFamily: "'Share Tech Mono', monospace", color: '#22c55e' }}
          >
            ACCESS GRANTED — ENTERING VAULT SYSTEM
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
