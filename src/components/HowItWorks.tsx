import React from 'react';
import { ShoppingBag, MessageCircle, Truck } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '01',
      icon: ShoppingBag,
      title: 'Pick Your Product',
      description: 'Browse our catalog of celebrity sarees, kurtis, electronics, and home decor. Choose your size/color preference.',
      color: 'bg-orange-50 text-orange-600 border-orange-200',
    },
    {
      number: '02',
      icon: MessageCircle,
      title: 'Confirm on WhatsApp',
      description: 'Click "Buy on WhatsApp". This launches a pre-filled chat with product stock info. Share your delivery address in chat.',
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    },
    {
      number: '03',
      icon: Truck,
      title: 'Track Your Delivery',
      description: 'Our team confirms your order in chat, dispatches in 24 hours, and shares tracking updates right to your doorstep.',
      color: 'bg-blue-50 text-blue-600 border-blue-200',
    },
  ];

  return (
    <section className="py-12 bg-slate-900 text-white rounded-3xl my-8 overflow-hidden relative border border-slate-800 shadow-2xl">
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
            Simple 3-Step Ordering
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-3">
            How Ordering Works on HeavyKart
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            No password creation, no card entry, no abandoned cart emails. Just simple human chat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((st) => {
            const IconComp = st.icon;
            return (
              <div
                key={st.number}
                className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 hover:border-amber-400/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl border ${st.color}`}>
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="font-mono font-bold text-2xl text-slate-600">
                      {st.number}
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-lg mb-2">{st.title}</h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {st.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
