import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Minus, Send, Sparkles } from 'lucide-react';
import { useShePowerAssistant } from '../../hooks/useShePowerAssistant';
import { MessageBubble } from './MessageBubble';
import { QuickActions } from './QuickActions';
import { TypingIndicator } from './TypingIndicator';

interface ChatPanelProps {
  onClose: () => void;
}

export const ChatPanel: React.FC<ChatPanelProps> = ({ onClose }) => {
  const { messages, isThinking, sendMessage, retryLast } = useShePowerAssistant();
  const [draft, setDraft] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isThinking]);

  const handleSend = (text: string) => {
    if (!text.trim() || isThinking) return;
    sendMessage(text);
    setDraft('');
  };

  const lastMessage = messages[messages.length - 1];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: 16 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="fixed z-[1000] inset-x-4 bottom-4 top-20 sm:inset-auto sm:bottom-7 sm:right-7 sm:w-[380px] sm:h-[600px] sm:max-h-[80vh] flex flex-col overflow-hidden rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-[0_20px_60px_rgba(23,59,104,0.35)]"
      role="dialog"
      aria-label="ShePower AI assistant"
      aria-modal="true"
    >
      <div className="flex items-center justify-between gap-3 px-5 py-4 bg-gradient-to-r from-[#173B68] to-[#285A91] text-white shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center shrink-0 ring-1 ring-white/30">
            <Sparkles className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">ShePower AI</p>
            <p className="text-[11px] text-[#A9C5DF] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
              Online
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Minimize ShePower AI"
          className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer transition-colors"
        >
          <Minus className="w-4 h-4" />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4 gap-3">
            <span className="w-12 h-12 rounded-full bg-gradient-to-br from-[#285A91] to-[#173B68] flex items-center justify-center ring-1 ring-white/30">
              <Sparkles className="w-5 h-5 text-white" />
            </span>
            <p className="text-sm text-[#173B68] font-medium">Hello! Welcome to She Power.</p>
            <p className="text-xs text-[#668BAF] max-w-[220px]">
              Ask me about our editions, speakers, events, or partnerships — or pick a topic below.
            </p>
          </div>
        ) : (
          messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              onRetry={message.id === lastMessage?.id && message.status === 'error' ? retryLast : undefined}
            />
          ))
        )}
        {isThinking && <TypingIndicator />}
      </div>

      <QuickActions onSelect={handleSend} disabled={isThinking} />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(draft);
        }}
        className="flex items-center gap-2 px-4 py-3 border-t border-white/40 bg-white/40 shrink-0"
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask ShePower AI anything..."
          aria-label="Message ShePower AI"
          className="flex-1 min-w-0 h-10 px-4 rounded-full bg-white/80 border border-[#A9C5DF]/50 text-sm text-[#173B68] placeholder:text-[#668BAF] focus:outline-none focus:border-[#285A91]"
        />
        <button
          type="submit"
          disabled={!draft.trim() || isThinking}
          aria-label="Send message"
          className="w-10 h-10 shrink-0 rounded-full bg-[#173B68] hover:bg-[#285A91] disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center cursor-pointer transition-colors"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </motion.div>
  );
};
