import { motion } from 'framer-motion';
import { ShieldCheck, RotateCcw } from 'lucide-react';
import { VAULTS } from '../data/vaults';
import { useAudio } from '../hooks/useAudio';
import { useEffect } from 'react';

interface VictoryScreenProps {
  onRestart: () => void;
}

export function VictoryScreen({ onRestart }: VictoryScreenProps) {
  const { playVictoryFanfare, playButtonHover } = useAudio();

  useEffect(() => {
    playVictoryFanfare();
  }, [playVictoryFanfare]);

  const victoryText = "CHRONOVAULT CLEARED".split('');

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 relative overflow-hidden z-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 to-transparent pointer-events-none" />
      
      {/* Background Rotating Vault Grid */}
      <motion.div 
        animate={{ rotateX: 60, rotateZ: 360 }}
        transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 flex items-center justify-center z-0 opacity-10 pointer-events-none perspective-[1000px]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="grid grid-cols-4 gap-8">
          {VAULTS.map((v) => (
            <div key={v.id} className="w-32 h-32 border-2 border-primary flex items-center justify-center text-primary text-4xl font-bold">
              {v.id.toString().padStart(2, '0')}
            </div>
          ))}
        </div>
      </motion.div>
      
      <motion.div
        className="text-center max-w-4xl relative z-20 flex flex-col items-center"
      >
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
          className="mb-8"
        >
          <motion.div 
            animate={{ rotateY: [-15, 15, -15] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="relative"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <ShieldCheck className="w-40 h-40 text-primary drop-shadow-[0_0_20px_hsl(var(--primary))]" />
            <motion.div 
              animate={{ x: ['-100%', '200%'] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 blur-sm transform -skew-x-12"
              style={{ mixBlendMode: 'overlay' }}
            />
          </motion.div>
        </motion.div>

        <div className="flex justify-center mb-6">
          {victoryText.map((char, index) => (
            <motion.span
              key={index}
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1 + index * 0.1, type: "spring", stiffness: 200 }}
              className="text-5xl md:text-7xl font-bold font-sans text-primary tracking-widest drop-shadow-[0_0_15px_rgba(246,196,17,0.8)]"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 3 }}
          className="font-mono text-2xl text-foreground mb-16 space-y-4 bg-black/50 p-6 border border-primary/30 rounded-lg backdrop-blur-sm"
        >
          <p className="tracking-widest">MISSION STATUS: <span className="text-primary font-bold animate-pulse">SUCCESS</span></p>
          <p className="text-muted-foreground text-sm">ALL 10 VAULTS COMPROMISED. SECRETS ACQUIRED.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4 }}
        >
          <button
            onClick={onRestart}
            onMouseEnter={playButtonHover}
            className="group px-10 py-5 border-2 border-primary text-primary font-bold text-2xl uppercase tracking-widest relative overflow-hidden transition-colors"
          >
            <span className="absolute inset-0 bg-primary transform scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-300 ease-out z-0" />
            <span className="relative z-10 flex items-center gap-3 group-hover:text-primary-foreground transition-colors duration-300">
              <RotateCcw className="w-8 h-8 group-hover:-rotate-180 transition-transform duration-500" />
              WIPE DRIVE & RESTART
            </span>
          </button>
        </motion.div>
      </motion.div>

      {/* Holographic lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-10">
        <div className="w-full h-full bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,hsl(var(--primary))_2px,hsl(var(--primary))_4px)] mix-blend-overlay" />
      </div>

      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 5 }}
        className="absolute bottom-8 right-8 z-30 max-w-md bg-card border-2 border-primary/50 text-foreground p-6 rounded-xl shadow-2xl"
      >
        <p className="font-mono text-sm leading-relaxed text-primary">
          "Against all probability... against all logic... you did it.<br/>
          All 10 vaults. Breached.<br/>
          I'd say I'm impressed but my pride module is still buffering."
        </p>
        <div className="mt-2 text-right text-xs text-muted-foreground font-mono">- GLITCH v2.0</div>
      </motion.div>
    </div>
  );
}
