import React, { useState, useEffect } from 'react';
import { MessageCircle, ShieldCheck, Truck, Sparkles, Clock, Star, ArrowRight } from 'lucide-react';
import { createWhatsAppLink, buildSingleProductWhatsAppMessage, formatINR } from '../utils/helpers';
import { PRODUCTS, WHATSAPP_DISPLAY } from '../data/products';

interface HeroBannerProps {
  onExploreClick: () => void;
  onSelectProduct: (productId: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onExploreClick, onSelectProduct }) => {
  // Deal countdown timer state
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 25, seconds: 40 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 6, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const featuredProduct = PRODUCTS[0]; // Krithi Shetty Saree

  const directOrderMessage = buildSingleProductWhatsAppMessage(featuredProduct);
  const directOrderUrl = createWhatsAppLink(directOrderMessage);

  return (
    <div className="relative bg-gradient-to-b from-amber-500/10 via-orange-50/50 to-white pt-8 pb-12 overflow-hidden">
      {/* Background Decorative Pattern */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-amber-300/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-orange-400/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-amber-200 shadow-xs mb-6 text-xs font-bold text-slate-800">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              <span>Fast Dispatch · 100% Cash on Delivery Across India</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl xl:text-6xl text-slate-900 tracking-tight leading-[1.08] mb-4">
              Shop More, <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600">
                Pay Less!
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
              Discover celebrity sarees, viral festival lehengas, trending kurtis & smart gadgets at direct warehouse prices. Confirm every order on WhatsApp with real stock photos!
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-8">
              <a
                href={directOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-bold text-base px-7 py-3.5 rounded-full shadow-lg shadow-emerald-600/30 transition-all hover:scale-[1.02] active:scale-95"
              >
                <MessageCircle className="w-5 h-5 fill-white/20" />
                <span>Chat & Order on WhatsApp</span>
              </a>

              <button
                onClick={onExploreClick}
                className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 active:bg-black text-amber-300 font-semibold text-base px-6 py-3.5 rounded-full transition-all cursor-pointer hover:shadow-md"
              >
                <span>Browse Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-amber-200/60 w-full max-w-lg">
              <div>
                <span className="font-display font-bold text-2xl sm:text-3xl text-slate-900 block">12,400+</span>
                <span className="text-xs text-slate-500 font-medium">Orders Delivered</span>
              </div>
              <div>
                <span className="font-display font-bold text-2xl sm:text-3xl text-slate-900 block">4.8 ★</span>
                <span className="text-xs text-slate-500 font-medium">Customer Rating</span>
              </div>
              <div>
                <span className="font-display font-bold text-2xl sm:text-3xl text-slate-900 block">24 Hrs</span>
                <span className="text-xs text-slate-500 font-medium">Dispatch Guarantee</span>
              </div>
            </div>

          </div>

          {/* Right Hero Showcase Card (Krithi Shetty Saree Featured Hot Deal) */}
          <div className="lg:col-span-5 relative">
            <div className="relative bg-white rounded-3xl p-4 sm:p-5 border border-amber-200 shadow-2xl shadow-orange-500/10 group transition-all hover:shadow-orange-500/20">
              
              {/* Product Media */}
              <div 
                className="relative aspect-4/5 rounded-2xl overflow-hidden bg-slate-100 cursor-pointer"
                onClick={() => onSelectProduct(featuredProduct.id)}
              >
                <img 
                  src={featuredProduct.frontImage} 
                  alt={featuredProduct.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />

                {/* Badge Overlay */}
                <div className="absolute top-3 left-3 bg-slate-900 text-amber-300 text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>TODAY'S VIRAL DEAL</span>
                </div>

                {/* Discount Tag */}
                <div className="absolute top-3 right-3 bg-rose-600 text-white font-extrabold text-xs px-2.5 py-1 rounded-lg shadow-md">
                  77% OFF
                </div>

                {/* Countdown Timer Bar */}
                <div className="absolute bottom-3 left-3 right-3 bg-slate-900/90 backdrop-blur-md text-white rounded-xl p-2.5 flex items-center justify-between text-xs border border-white/20">
                  <div className="flex items-center gap-1.5 text-amber-300 font-semibold">
                    <Clock className="w-4 h-4 animate-spin-slow" />
                    <span>Offer Ends In:</span>
                  </div>
                  <div className="font-mono font-bold text-sm text-white tracking-widest bg-slate-800 px-2.5 py-0.5 rounded-md border border-slate-700">
                    {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="pt-4 px-1">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span className="font-semibold text-orange-600 uppercase tracking-wider">{featuredProduct.categoryName}</span>
                  <span className="flex items-center gap-1 font-bold text-slate-800 bg-amber-100 px-2 py-0.5 rounded-md text-[11px]">
                    <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                    {featuredProduct.rating} ({featuredProduct.reviewsCount})
                  </span>
                </div>

                <h3 
                  onClick={() => onSelectProduct(featuredProduct.id)}
                  className="font-bold text-slate-900 text-base sm:text-lg line-clamp-1 hover:text-orange-600 transition-colors cursor-pointer"
                >
                  {featuredProduct.name}
                </h3>

                <div className="mt-2 flex items-baseline justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display font-extrabold text-2xl text-slate-900">
                      {formatINR(featuredProduct.price)}
                    </span>
                    <span className="text-slate-400 text-sm line-through">
                      {formatINR(featuredProduct.originalPrice)}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-200">
                    COD: {formatINR(featuredProduct.codPrice)}
                  </span>
                </div>

                {/* Direct Action */}
                <div className="mt-4">
                  <a
                    href={directOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm py-3 rounded-xl transition-all shadow-md"
                  >
                    <MessageCircle className="w-4 h-4 fill-white/20" />
                    <span>Buy This Saree on WhatsApp</span>
                  </a>
                </div>
              </div>

            </div>

            {/* Floating Live Status Card Overlay */}
            <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xl items-center gap-3 animate-float max-w-xs z-20">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                ✓
              </div>
              <div className="text-xs">
                <p className="font-bold text-slate-900">Order Confirmed</p>
                <p className="text-slate-500">Customer in Hyderabad via WhatsApp</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
