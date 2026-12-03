import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X } from 'lucide-react';

interface ChatOrbProps {
  onOpen: () => void;
}

const PARTICLES = [
  { top: '10%', left: '18%', delay: 0 },
  { top: '70%', left: '14%', delay: 0.6 },
  { top: '20%', left: '78%', delay: 1.1 },
  { top: '75%', left: '72%', delay: 1.6 }
];

export const ChatOrb: React.FC<ChatOrbProps> = ({ onOpen }) => {
  const [showWelcome, setShowWelcome] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => setShowWelcome(true), 1400);
    return () => clearTimeout(showTimer);
  }, []);

  const hideWelcome = () => setDismissed(true);

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-[1000] flex flex-col items-end gap-3">
      <AnimatePresence>
        {showWelcome && !dismissed && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative max-w-[220px] rounded-2xl rounded-br-sm bg-white/90 backdrop-blur-md border border-[#A9C5DF]/50 shadow-[0_8px_30px_rgba(23,59,104,0.18)] px-4 py-3"
          >
            <button
              type="button"
              onClick={hideWelcome}
              aria-label="Dismiss welcome message"
              className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#173B68] text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
            <p className="text-sm text-[#173B68] leading-snug">
              Hello! Welcome to <span className="font-semibold">She Power</span>.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={onOpen}
        aria-label="Open ShePower AI assistant"
        className="relative w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#285A91]"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#A9C5DF]/50 blur-xl"
          animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {PARTICLES.map((p, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className="absolute w-1.5 h-1.5 rounded-full bg-white"
            style={{ top: p.top, left: p.left }}
            animate={{ opacity: [0, 1, 0], scale: [0.6, 1, 0.6] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
          />
        ))}

        <span
          aria-hidden="true"
          className="relative z-10 w-full h-full rounded-full bg-gradient-to-br from-[#285A91] via-[#173B68] to-[#0E2A4D] shadow-[0_8px_24px_rgba(23,59,104,0.45)] flex items-center justify-center ring-1 ring-white/20"
        >
          <Sparkles className="w-7 h-7 text-[#E8F1F8]" />
        </span>
      </motion.button>
    </div>
  );
};
