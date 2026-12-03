import React from 'react';
import { motion } from 'motion/react';
import { AlertCircle, RefreshCcw } from 'lucide-react';
import type { ChatMessage } from '../../types/chatbot';

interface MessageBubbleProps {
  message: ChatMessage;
  onRetry?: () => void;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, onRetry }) => {
  const isUser = message.role === 'user';
  const isError = message.status === 'error';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[82%] whitespace-pre-line text-sm leading-relaxed px-4 py-2.5 rounded-2xl ${
          isUser
            ? 'bg-[#173B68] text-white rounded-br-sm'
            : isError
            ? 'bg-red-50 text-red-700 border border-red-200 rounded-bl-sm'
            : 'bg-white/80 backdrop-blur-sm text-[#173B68] border border-[#A9C5DF]/40 rounded-bl-sm'
        }`}
      >
        {isError && (
          <div className="flex items-center gap-1.5 mb-1 text-xs font-semibold uppercase tracking-wide">
            <AlertCircle className="w-3.5 h-3.5" />
            Something went wrong
          </div>
        )}
        {message.text}
        {isError && onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 hover:text-red-900 cursor-pointer"
          >
            <RefreshCcw className="w-3 h-3" />
            Try again
          </button>
        )}
      </div>
    </motion.div>
  );
};
