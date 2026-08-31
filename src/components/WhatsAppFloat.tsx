import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { createWhatsAppLink, buildSupportWhatsAppMessage } from '../utils/helpers';

export const WhatsAppFloat: React.FC = () => {
  const [tooltipDismissed, setTooltipDismissed] = useState(false);

  const directChatUrl = createWhatsAppLink(buildSupportWhatsAppMessage());

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2 group">
      {/* Tooltip Bubble */}
      {!tooltipDismissed && (
        <div className="bg-slate-900 text-white text-xs font-semibold px-3.5 py-2 rounded-2xl shadow-xl border border-slate-700 flex items-center gap-2 animate-bounce">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>Chat with us on WhatsApp!</span>
          <button 
            onClick={() => setTooltipDismissed(true)}
            className="text-slate-400 hover:text-white p-0.5 rounded-full ml-1"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Floating Button with Pulse Ring */}
      <a
        href={directChatUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-white flex items-center justify-center shadow-2xl shadow-emerald-500/50 transition-all hover:scale-110 cursor-pointer"
        aria-label="Order or Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-30 pointer-events-none"></span>
        <MessageCircle className="w-7 h-7 fill-white/20 relative z-10" />
      </a>
    </div>
  );
};
