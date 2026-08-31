import React from 'react';
import { ShieldCheck, Truck, Tag, Award } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const trustItems = [
    {
      icon: Award,
      title: 'Best Quality',
      subtitle: 'Verified stock before dispatch',
      color: 'text-amber-600 bg-amber-50 border-amber-200',
    },
    {
      icon: ShieldCheck,
      title: '100% Cash on Delivery',
      subtitle: 'Pay cash at your doorstep',
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    },
    {
      icon: Tag,
      title: 'Best Deals Guaranteed',
      subtitle: 'Direct warehouse prices',
      color: 'text-orange-600 bg-orange-50 border-orange-200',
    },
    {
      icon: Truck,
      title: 'Fast 24-Hr Dispatch',
      subtitle: 'Express courier across India',
      color: 'text-blue-600 bg-blue-50 border-blue-200',
    },
  ];

  return (
    <section className="bg-white border-y border-slate-200/80 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {trustItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-100 bg-slate-50/60 hover:bg-white hover:border-slate-200 hover:shadow-xs transition-all"
              >
                <div className={`p-2.5 rounded-xl border ${item.color} shrink-0`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm leading-snug">{item.title}</h4>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
