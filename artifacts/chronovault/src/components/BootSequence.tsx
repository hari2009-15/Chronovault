import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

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

  useEffect(() => {
    let currentLine = 0;
    
    const interval = setInterval(() => {
      if (currentLine < BOOT_TEXT.length) {
        setLines(prev => [...prev, BOOT_TEXT[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowTitle(true), 500);
      }
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-background font-mono p-8 z-10">
      <div className="w-full max-w-2xl">
        <div className="space-y-6 mb-12 min-h-[220px]">
          {lines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xl md:text-2xl tracking-widest font-bold"
              style={{ color: '#f6c411', textShadow: '0 0 10px #f6c411' }}
            >
              {`> ${line}`}
            </motion.p>
          ))}
          {!showTitle && lines.length < BOOT_TEXT.length && (
            <motion.p
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="text-xl md:text-2xl"
              style={{ color: '#f6c411' }}
            >
              {`> _`}
            </motion.p>
          )}
        </div>

        {showTitle && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center"
          >
            <h1 className="text-6xl md:text-8xl font-bold font-sans text-primary glitch-text mb-12 tracking-widest text-center" data-text="CHRONOVAULT">
              CHRONOVAULT
            </h1>
            
            <div className="flex flex-col gap-6 w-full max-w-md">
              {hasSavedProgress && (
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 20px hsl(var(--primary))" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onComplete}
                  className="w-full py-4 border-2 border-primary text-primary font-bold text-xl uppercase tracking-widest relative overflow-hidden group bg-primary/10"
                >
                  <span className="relative z-10">Resume Mission</span>
                </motion.button>
              )}
              
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px hsl(var(--primary))" }}
                whileTap={{ scale: 0.95 }}
                onClick={onComplete}
                className="w-full py-4 bg-primary text-primary-foreground font-bold text-xl uppercase tracking-widest shadow-[0_0_15px_hsl(var(--primary))]"
              >
                Enter Vault System
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
