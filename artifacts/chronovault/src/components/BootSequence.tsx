import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAudio } from '../hooks/useAudio';

const BOOT_TEXT = [
  "CHRONOVAULT SYSTEMS ONLINE",
  "INITIALIZING VAULT SEQUENCE",
  "10 VAULTS DETECTED",
  "CLEARANCE REQUIRED"
];

interface BootSequenceProps {
  onComplete: () => void;
  hasSavedProgress: boolean;
}

export function BootSequence({ onComplete, hasSavedProgress }: BootSequenceProps) {
  const [lines, setLines] = useState<string[]>([]);
  const [showTitle, setShowTitle] = useState(false);
  const [started, setStarted] = useState(false);
  const { playBootBeep, playCorrectPassword, playButtonHover, initCtx } = useAudio();

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!started) return;
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < BOOT_TEXT.length) {
        setLines(prev => [...prev, BOOT_TEXT[currentLine]]);
        playBootBeep();
        currentLine++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowTitle(true), 800);
      }
    }, 750);
    return () => clearInterval(interval);
  }, [started, playBootBeep]);

  const handleEnter = () => {
    initCtx();
    playCorrectPassword();
    onComplete();
  };

  if (!started) return <div className="fixed inset-0 bg-black z-50" />;

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-background font-mono p-8 z-10">
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 bg-white pointer-events-none z-50"
      />

      <div className="w-full max-w-2xl relative z-10">
        <div className="space-y-5 mb-10 min-h-[200px]">
          {lines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="text-xl md:text-2xl tracking-widest font-bold"
              style={{ color: '#f6c411', textShadow: '0 0 12px rgba(246,196,17,0.8)' }}
            >
              {`> ${line}`}
            </motion.p>
          ))}
          {!showTitle && lines.length < BOOT_TEXT.length && (
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 0.9 }}
              className="text-xl md:text-2xl block"
              style={{ color: '#f6c411' }}
            >
              {`> _`}
            </motion.span>
          )}
        </div>

        {showTitle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center"
          >
            {/* Title — single element, no clip-path trick */}
            <div className="relative mb-4 text-center">
              <motion.h1
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', damping: 14, stiffness: 120 }}
                className="text-7xl md:text-9xl font-bold tracking-widest text-center select-none"
                style={{
                  fontFamily: "'Rajdhani', sans-serif",
                  color: '#f6c411',
                  textShadow: '0 0 30px rgba(246,196,17,0.9), 0 0 60px rgba(246,196,17,0.4)',
                  letterSpacing: '0.12em',
                }}
              >
                CHRONOVAULT
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, rotate: -55, scale: 2.5 }}
                animate={{ opacity: 1, rotate: -12, scale: 1 }}
                transition={{ delay: 0.45, type: 'spring', damping: 12 }}
                className="absolute -top-3 -right-8 px-3 py-1 font-bold text-lg tracking-widest"
                style={{
                  border: '3px solid #f33538',
                  color: '#f33538',
                  textShadow: '0 0 8px rgba(243,53,56,0.6)',
                  boxShadow: '0 0 12px rgba(243,53,56,0.3)',
                  fontFamily: "'Rajdhani', sans-serif",
                }}
              >
                CLASSIFIED
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-sm tracking-[0.25em] mb-10 text-center"
              style={{ color: '#d3d8dc', fontFamily: "'Share Tech Mono', monospace" }}
            >
              UNDERGROUND VAULT ACCESS TERMINAL
            </motion.p>

            <div className="flex flex-col gap-5 w-full max-w-sm">
              {hasSavedProgress && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  whileHover={{ scale: 1.04, boxShadow: "0 0 24px rgba(246,196,17,0.5)" }}
                  whileTap={{ scale: 0.96 }}
                  onHoverStart={playButtonHover}
                  onClick={handleEnter}
                  className="w-full py-4 font-bold text-lg uppercase tracking-widest"
                  style={{
                    border: '2px solid #f6c411',
                    color: '#f6c411',
                    background: 'rgba(246,196,17,0.1)',
                    fontFamily: "'Rajdhani', sans-serif",
                  }}
                >
                  Resume Mission
                </motion.button>
              )}

              <div className="relative w-full">
                <motion.div
                  animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0, 0.4] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute inset-0 rounded pointer-events-none"
                  style={{ border: '2px solid #f6c411' }}
                />
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: hasSavedProgress ? 1.0 : 0.9 }}
                  whileHover={{ scale: 1.04, boxShadow: "0 0 32px rgba(246,196,17,0.6)" }}
                  whileTap={{ scale: 0.96 }}
                  onHoverStart={playButtonHover}
                  onClick={handleEnter}
                  className="relative z-10 w-full py-4 font-bold text-xl uppercase tracking-widest"
                  style={{
                    background: '#f6c411',
                    color: '#111a1e',
                    fontFamily: "'Rajdhani', sans-serif",
                    boxShadow: '0 0 18px rgba(246,196,17,0.5)',
                  }}
                >
                  Enter Vault System
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
