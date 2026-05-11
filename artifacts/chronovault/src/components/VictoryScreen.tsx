import { motion } from 'framer-motion';
import { ShieldCheck, RotateCcw } from 'lucide-react';

interface VictoryScreenProps {
  onRestart: () => void;
}

export function VictoryScreen({ onRestart }: VictoryScreenProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 relative overflow-hidden z-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 to-transparent pointer-events-none" />
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-center max-w-3xl relative z-10"
      >
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <ShieldCheck className="w-32 h-32 text-primary" />
            <motion.div 
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 bg-primary blur-2xl -z-10 opacity-50 rounded-full"
            />
          </div>
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-bold font-sans text-primary mb-6 glitch-text tracking-widest shadow-primary drop-shadow-[0_0_15px_rgba(246,196,17,0.8)]" data-text="CHRONOVAULT CLEARED">
          CHRONOVAULT CLEARED
        </h1>
        
        <div className="font-mono text-xl text-foreground mb-12 space-y-4">
          <p className="tracking-widest">MISSION STATUS: <span className="text-primary font-bold">SUCCESS</span></p>
          <p className="text-muted-foreground text-sm">ALL 10 VAULTS COMPROMISED. SECRETS ACQUIRED.</p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <button
            onClick={onRestart}
            className="group px-8 py-4 border-2 border-primary text-primary font-bold text-xl uppercase tracking-widest relative overflow-hidden hover:text-primary-foreground transition-colors"
          >
            <span className="absolute inset-0 bg-primary transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0" />
            <span className="relative z-10 flex items-center gap-3">
              <RotateCcw className="w-6 h-6" />
              WIPE DRIVE & RESTART
            </span>
          </button>
        </motion.div>
      </motion.div>

      {/* Holographic lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="w-full h-full bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,hsl(var(--primary))_2px,hsl(var(--primary))_4px)] mix-blend-overlay" />
      </div>
    </div>
  );
}
