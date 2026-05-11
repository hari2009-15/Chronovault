import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type MascotState = 'idle' | 'success' | 'failure' | 'boot';

const FAILURE_MESSAGES = [
  "BRO THAT PASSWORD WAS ACTUALLY EMBARRASSING",
  "You really thought that would work?",
  "At this rate the vault will rust before you open it.",
  "Did you just guess the capital of France? Really?",
  "My circuits are secondhand cringing right now.",
  "SECURITY ALERT: INCOMPETENCE DETECTED",
  "That was so wrong it almost circled back to right. Almost.",
  "I've seen smarter attempts from a potato."
];

const SUCCESS_MESSAGES = [
  "WAIT... YOU GOT IT?! I did not see that coming.",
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
    if (customMessage) { setMessage(customMessage); return; }
    let msgList = IDLE_MESSAGES;
    if (state === 'failure') msgList = FAILURE_MESSAGES;
    if (state === 'success') msgList = SUCCESS_MESSAGES;
    if (state === 'boot') msgList = ["Oh great, another wannabe hacker. Let's see how fast you embarrass yourself."];
    setMessage(msgList[Math.floor(Math.random() * msgList.length)]);
  }, [state, customMessage]);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-end gap-3 max-w-xs pointer-events-none">
      <AnimatePresence mode="wait">
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, scale: 0.5, x: 40, y: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ type: 'spring', damping: 14, stiffness: 220 }}
            className="relative mb-10"
            style={{
              background: 'rgba(8, 18, 22, 0.97)',
              border: '2px solid rgba(246,196,17,0.6)',
              borderRadius: '12px 12px 0 12px',
              padding: '12px 14px',
              boxShadow: '0 0 20px rgba(246,196,17,0.15)',
            }}
          >
            <p className="font-mono text-sm leading-relaxed" style={{ color: '#f6c411' }}>{message}</p>
            <div
              className="absolute -bottom-[10px] right-0 w-4 h-4 transform rotate-45"
              style={{
                background: 'rgba(8, 18, 22, 0.97)',
                borderRight: '2px solid rgba(246,196,17,0.6)',
                borderBottom: '2px solid rgba(246,196,17,0.6)',
                marginRight: '10px',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        animate={
          state === 'failure' ? { x: [-10, 10, -10, 10, 0], scale: [1, 1.08, 1] } :
          state === 'success' ? { y: [0, -35, 0, -18, 0], scale: [1, 1.1, 1] } :
          { y: [0, -5, 0] }
        }
        transition={
          state === 'idle' ? { repeat: Infinity, duration: 2.2, ease: "easeInOut" } :
          state === 'success' ? { duration: 0.9, times: [0, 0.3, 0.6, 0.8, 1] } :
          { duration: 0.35 }
        }
        className="w-28 h-28 relative flex-shrink-0"
      >
        <svg viewBox="0 0 100 110" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" style={{ filter: 'drop-shadow(0 0 8px rgba(246,196,17,0.6))' }}>
          {/* Body */}
          <rect x="15" y="28" width="70" height="55" rx="12" fill="#0d1f26" stroke="#f6c411" strokeWidth="3.5"/>
          {/* Inner body panel */}
          <rect x="22" y="35" width="56" height="40" rx="6" fill="#0a1a20" stroke="rgba(246,196,17,0.2)" strokeWidth="1"/>
          {/* Eyes */}
          <rect
            x="28" y={state === 'failure' ? 48 : 40}
            width="14" height={state === 'failure' ? 3 : 14}
            rx="7"
            fill={state === 'failure' ? "#f33538" : "#f6c411"}
            style={{ transition: 'all 0.2s ease' }}
          />
          <rect
            x="58" y={state === 'failure' ? 48 : 40}
            width="14" height={state === 'failure' ? 3 : 14}
            rx="7"
            fill={state === 'failure' ? "#f33538" : "#f6c411"}
            style={{ transition: 'all 0.2s ease' }}
          />
          {/* Eye glow */}
          {state !== 'failure' && (
            <>
              <rect x="28" y="40" width="14" height="14" rx="7" fill="rgba(246,196,17,0.3)" />
              <rect x="58" y="40" width="14" height="14" rx="7" fill="rgba(246,196,17,0.3)" />
            </>
          )}
          {/* Mouth */}
          <path
            d={state === 'success' ? "M 34 68 Q 50 78 66 68" : state === 'failure' ? "M 34 68 Q 50 60 66 68" : "M 38 67 L 62 67"}
            stroke="#d3d8dc" strokeWidth="3.5" strokeLinecap="round"
            style={{ transition: 'd 0.3s ease' }}
          />
          {/* Antenna */}
          <line x1="50" y1="28" x2="50" y2="8" stroke="#f6c411" strokeWidth="3.5"/>
          <circle cx="50" cy="7" r="6" fill={state === 'failure' ? "#f33538" : "#f6c411"}/>
          <circle cx="50" cy="7" r="3" fill={state === 'failure' ? "rgba(243,53,56,0.5)" : "rgba(246,196,17,0.4)"}/>
          {/* Legs */}
          <line x1="33" y1="83" x2="28" y2="100" stroke="#f6c411" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="67" y1="83" x2="72" y2="100" stroke="#f6c411" strokeWidth="3.5" strokeLinecap="round"/>
          {/* Feet */}
          <ellipse cx="27" cy="102" rx="6" ry="3" fill="#f6c411"/>
          <ellipse cx="73" cy="102" rx="6" ry="3" fill="#f6c411"/>
          {/* Chest detail */}
          <circle cx="50" cy="62" r="4" fill="none" stroke="rgba(246,196,17,0.4)" strokeWidth="1.5"/>
          <circle cx="50" cy="62" r="2" fill={state === 'success' ? "#f6c411" : state === 'failure' ? "#f33538" : "rgba(246,196,17,0.3)"}/>
        </svg>
      </motion.div>
    </div>
  );
}
