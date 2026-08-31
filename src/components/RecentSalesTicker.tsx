import React, { useState, useEffect } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { RECENT_SALES } from '../data/products';

export const RecentSalesTicker: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;

    // Show first popup after 3 seconds
    const initialTimer = setTimeout(() => setVisible(true), 3000);

    // Rotate every 9 seconds
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrentIdx(prev => (prev + 1) % RECENT_SALES.length);
        setVisible(true);
      }, 1000);
    }, 9000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [dismissed]);

  if (dismissed || !visible) return null;

  const sale = RECENT_SALES[currentIdx];

  return (
    <div className="fixed bottom-5 left-5 z-40 max-w-xs bg-slate-900 text-white p-3 rounded-2xl shadow-xl border border-slate-700 flex items-center gap-3 animate-slide-up">
      <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0 border border-orange-500/30">
        <ShoppingBag className="w-5 h-5" />
      </div>

      <div className="flex-1 min-w-0 text-xs">
        <p className="font-bold text-white line-clamp-1">
          {sale.name} <span className="font-normal text-slate-400">from {sale.city}</span>
        </p>
        <p className="text-amber-300 font-semibold line-clamp-1">
          Ordered {sale.product}
        </p>
        <p className="text-[10px] text-slate-400 mt-0.5">{sale.time}</p>
      </div>

      <button
        onClick={() => setDismissed(true)}
        className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 shrink-0"
        title="Dismiss"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
