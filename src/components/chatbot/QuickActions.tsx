import React from 'react';
import { QUICK_ACTIONS } from '../../data/chatbotKnowledge';

interface QuickActionsProps {
  onSelect: (prompt: string) => void;
  disabled?: boolean;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ onSelect, disabled }) => {
  return (
    <div className="flex flex-wrap gap-2 px-4 pb-1">
      {QUICK_ACTIONS.map((action) => (
        <button
          key={action.id}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(action.prompt)}
          className="text-xs font-medium px-3 py-1.5 rounded-full border border-[#A9C5DF]/60 text-[#173B68] bg-white/70 hover:bg-[#E8F1F8] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          {action.label}
        </button>
      ))}
    </div>
  );
};
