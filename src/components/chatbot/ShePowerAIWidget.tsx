import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ChatOrb } from './ChatOrb';
import { ChatPanel } from './ChatPanel';

export const ShePowerAIWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <AnimatePresence mode="wait">
        {isOpen ? (
          <ChatPanel key="panel" onClose={() => setIsOpen(false)} />
        ) : (
          <ChatOrb key="orb" onOpen={() => setIsOpen(true)} />
        )}
      </AnimatePresence>
    </>
  );
};
