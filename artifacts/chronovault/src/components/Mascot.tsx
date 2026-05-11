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
    <div className="fixed bottom-4 right-4 z-40 flex items-end gap-4 max-w-sm pointer-events-none">
      <AnimatePresence mode="wait">
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className="bg-card border-2 border-primary/50 text-foreground p-4 rounded-xl rounded-br-none shadow-lg relative mb-8"
          >
            <p className="font-mono text-sm leading-relaxed">{message}</p>
            <div className="absolute -bottom-2 right-0 w-4 h-4 bg-card border-r-2 border-b-2 border-primary/50 transform rotate-45 translate-y-1/2 -translate-x-2"></div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        animate={
          state === 'failure' ? { rotate: [-10, 10, -10, 10, 0], scale: [1, 1.1, 1] } :
          state === 'success' ? { y: [0, -20, 0], scale: [1, 1.1, 1] } :
          { y: [0, -5, 0] }
        }
        transition={
          state === 'idle' ? { repeat: Infinity, duration: 2 } : { duration: 0.5 }
        }
        className="w-24 h-24 relative"
      >
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="30" width="60" height="50" rx="10" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth="4"/>
          {/* Eyes */}
          <rect 
            x="35"
            y={state === 'failure' ? 45 : 40}
            width="10"
            height={state === 'failure' ? 2 : 10}
            rx="5"
            fill={state === 'failure' ? "hsl(var(--destructive))" : "hsl(var(--primary))"}
            style={{ transition: 'all 0.2s ease' }}
          />
          <rect 
            x="55"
            y={state === 'failure' ? 45 : 40}
            width="10"
            height={state === 'failure' ? 2 : 10}
            rx="5"
            fill={state === 'failure' ? "hsl(var(--destructive))" : "hsl(var(--primary))"}
            style={{ transition: 'all 0.2s ease' }}
          />
          {/* Antenna */}
          <line x1="50" y1="30" x2="50" y2="10" stroke="hsl(var(--primary))" strokeWidth="4"/>
          <circle cx="50" cy="10" r="4" fill="hsl(var(--destructive))"/>
          {/* Mouth */}
          <path 
            d={state === 'success' ? "M 35 65 Q 50 75 65 65" : state === 'failure' ? "M 35 65 Q 50 60 65 65" : "M 40 65 L 60 65"}
            stroke="hsl(var(--foreground))" strokeWidth="4" strokeLinecap="round"
            style={{ transition: 'd 0.3s ease' }}
          />
        </svg>
      </motion.div>
    </div>
  );
}
