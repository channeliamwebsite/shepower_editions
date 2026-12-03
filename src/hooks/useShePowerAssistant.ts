import { useCallback, useRef, useState } from 'react';
import { ASSISTANT_THINKING_DELAY_MS, generateAssistantReply } from '../lib/chatbotEngine';
import type { ChatMessage } from '../types/chatbot';

let messageIdCounter = 0;
function nextId(prefix: string): string {
  messageIdCounter += 1;
  return `${prefix}-${messageIdCounter}`;
}

export function useShePowerAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const pendingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const sendMessage = useCallback((rawText: string) => {
    const text = rawText.trim();
    if (!text || isThinking) return;

    const userMessage: ChatMessage = { id: nextId('user'), role: 'user', text, status: 'sent' };
    setMessages((prev) => [...prev, userMessage]);
    setIsThinking(true);

    pendingTimeout.current = setTimeout(() => {
      try {
        const replyText = generateAssistantReply(text);
        const assistantMessage: ChatMessage = {
          id: nextId('assistant'),
          role: 'assistant',
          text: replyText,
          status: 'sent'
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch {
        const errorMessage: ChatMessage = {
          id: nextId('assistant'),
          role: 'assistant',
          text: 'Something went wrong while preparing a reply. Please try again.',
          status: 'error'
        };
        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setIsThinking(false);
      }
    }, ASSISTANT_THINKING_DELAY_MS);
  }, [isThinking]);

  const retryLast = useCallback(() => {
    const lastUser = [...messages].reverse().find((m) => m.role === 'user');
    if (!lastUser || isThinking) return;

    setMessages((prev) => (prev[prev.length - 1]?.status === 'error' ? prev.slice(0, -1) : prev));
    setIsThinking(true);
    pendingTimeout.current = setTimeout(() => {
      try {
        const replyText = generateAssistantReply(lastUser.text);
        setMessages((prev) => [...prev, { id: nextId('assistant'), role: 'assistant', text: replyText, status: 'sent' }]);
      } catch {
        setMessages((prev) => [
          ...prev,
          { id: nextId('assistant'), role: 'assistant', text: 'Still unable to reply. Please try again.', status: 'error' }
        ]);
      } finally {
        setIsThinking(false);
      }
    }, ASSISTANT_THINKING_DELAY_MS);
  }, [messages, isThinking]);

  const reset = useCallback(() => {
    if (pendingTimeout.current) clearTimeout(pendingTimeout.current);
    setMessages([]);
    setIsThinking(false);
  }, []);

  return { messages, isThinking, sendMessage, retryLast, reset };
}
