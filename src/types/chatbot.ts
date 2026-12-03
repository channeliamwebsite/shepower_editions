export type ChatRole = 'user' | 'assistant';

export type ChatMessageStatus = 'sent' | 'error';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  text: string;
  status?: ChatMessageStatus;
}

export interface QuickAction {
  id: string;
  label: string;
  prompt: string;
}
