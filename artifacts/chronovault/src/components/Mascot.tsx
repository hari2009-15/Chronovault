import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type MascotState = 'idle' | 'success' | 'failure' | 'boot';

const FAILURE_MESSAGES = [
  "BRO THAT PASSWORD WAS ACTUALLY EMBARRASSING",
  "You really thought that would work?",
  "At this rate the vault will rust before you open it.",
  "Did you... did you just guess the capital of France? Really?",
  "My circuits are secondhand cringing right now.",
  "SECURITY ALERT: INCOMPETENCE DETECTED",
  "That was so wrong it almost circled back to right. Almost.",
  "I've seen smarter attempts from a potato."
];

const SUCCESS_MESSAGES = [
  "WAIT... YOU GOT IT?! I... did not see that coming.",
  "INCREDIBLE. A MIRACLE. THE VAULT HAS OPENED.",
  "Against all odds, against all logic... you did it.",
  "Writing this down. History was made today."
];

const IDLE_MESSAGES = [
  "Pick a vault, genius. The locked ones are the ones with padlocks.",
  "I'd offer a hint but I'm too busy being disappointed.",
  "Vault 1 through 10. Sequential. Like numbers."
];

interface MascotProps {
  state: MascotState;
  customMessage?: string;
}

export function Mascot({ state, customMessage }: MascotProps) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (customMessage) {
      setMessage(customMessage);
      return;
    }
    
    let msgList = IDLE_MESSAGES;
    if (state === 'failure') msgList = FAILURE_MESSAGES;
    if (state === 'success') msgList = SUCCESS_MESSAGES;
    if (state === 'boot') msgList = ["Oh great, another wannabe hacker. Let's see how fast you embarrass yourself."];

    setMessage(msgList[Math.floor(Math.random() * msgList.length)]);
  }, [state, customMessage]);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-end gap-4 max-w-sm pointer-events-none">
      <AnimatePresence mode="wait">
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, scale: 0.5, x: 50, y: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ type: 'spring', damping: 12, stiffness: 200 }}
            className="bg-black/90 backdrop-blur-md border-2 border-primary/50 text-foreground p-4 rounded-xl rounded-br-none shadow-[0_0_20px_rgba(246,196,17,0.2)] relative mb-12"
          >
            <p className="font-mono text-sm leading-relaxed text-primary">{message}</p>
            <div className="absolute -bottom-2 right-0 w-4 h-4 bg-black border-r-2 border-b-2 border-primary/50 transform rotate-45 translate-y-1/2 -translate-x-6"></div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col items-center relative">
        <motion.div
          animate={
            state === 'failure' ? { x: [-10, 10, -10, 10, 0], scale: [1, 1.1, 1] } :
            state === 'success' ? { y: [0, -40, 0, -20, 0], scale: [1, 1.1, 1] } :
            { y: [0, -5, 0] }
          }
          transition={
            state === 'idle' ? { repeat: Infinity, duration: 2, ease: "easeInOut" } : 
            state === 'success' ? { duration: 0.8, times: [0, 0.3, 0.6, 0.8, 1] } : 
            { duration: 0.3 }
          }
          className="w-32 h-32 relative"
        >
          {/* Static Shimmer Effect */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNmZmYiLz48cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIi8+PC9zdmc+')] opacity-10 mix-blend-overlay rounded-xl pointer-events-none" />
          
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_0_10px_hsl(var(--primary))]">
            <rect x="15" y="25" width="70" height="55" rx="10" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth="4"/>
            {/* Eyes */}
            <rect 
              x="30"
              y={state === 'failure' ? 45 : 35}
              width="12"
              height={state === 'failure' ? 2 : 12}
              rx="6"
              fill={state === 'failure' ? "hsl(var(--destructive))" : "hsl(var(--primary))"}
              style={{ transition: 'all 0.2s ease' }}
            />
            <rect 
              x="58"
              y={state === 'failure' ? 45 : 35}
              width="12"
              height={state === 'failure' ? 2 : 12}
              rx="6"
              fill={state === 'failure' ? "hsl(var(--destructive))" : "hsl(var(--primary))"}
              style={{ transition: 'all 0.2s ease' }}
            />
            {/* Antenna */}
            <line x1="50" y1="25" x2="50" y2="5" stroke="hsl(var(--primary))" strokeWidth="4"/>
            <circle cx="50" cy="5" r="5" fill={state === 'failure' ? "hsl(var(--destructive))" : "hsl(var(--primary))"}/>
            {/* Mouth */}
            <path 
              d={state === 'success' ? "M 35 65 Q 50 75 65 65" : state === 'failure' ? "M 35 65 Q 50 55 65 65" : "M 40 65 L 60 65"}
              stroke="hsl(var(--foreground))" strokeWidth="4" strokeLinecap="round"
              style={{ transition: 'd 0.3s ease' }}
            />
            {/* Legs */}
            <path d="M 35 80 L 30 95 M 65 80 L 70 95" stroke="hsl(var(--primary))" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </motion.div>
        
        <div className="mt-2 bg-black border border-primary/30 px-3 py-1 text-[10px] font-mono text-primary tracking-widest shadow-[0_0_10px_rgba(246,196,17,0.2)]">
          GLITCH v2.0
        </div>
      </div>
    </div>
  );
}
