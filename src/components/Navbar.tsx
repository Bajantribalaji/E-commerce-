import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  MessageCircle, 
  Truck, 
  Menu, 
  X, 
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { CategoryId, FilterState } from '../types';
import { CATEGORIES, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/products';
import { createWhatsAppLink, buildSupportWhatsAppMessage } from '../utils/helpers';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenTracker: () => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenTracker,
  filters,
  setFilters,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters(prev => ({ ...prev, searchQuery: e.target.value }));
  };

  const handleCategorySelect = (catId: CategoryId) => {
    setFilters(prev => ({ ...prev, category: catId }));
    setMobileMenuOpen(false);
    // Smooth scroll to products
    const productsEl = document.getElementById('products-section');
    if (productsEl) {
      productsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const directChatUrl = createWhatsAppLink(buildSupportWhatsAppMessage());

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-amber-100 shadow-xs transition-all">
      {/* Top Announcement Ticker */}
      <div className="bg-slate-900 text-amber-300 text-xs py-2 px-4 overflow-hidden border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 font-medium tracking-wide">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>🔥 TODAY'S SPECIAL: Extra ₹50 OFF with code <strong className="text-white underline decoration-amber-400 decoration-2">HEAVY50</strong></span>
            <span className="hidden md:inline-block text-slate-500">|</span>
            <span className="hidden md:inline-flex items-center gap-1 text-slate-300">
              <Truck className="w-3.5 h-3.5 text-amber-400" /> Free Shipping Above ₹999 & Cash on Delivery Available
            </span>
          </div>
          <div className="hidden lg:flex items-center gap-4 text-slate-300">
            <span>Call/WhatsApp: <strong className="text-white font-semibold">{WHATSAPP_DISPLAY}</strong></span>
            <button 
              onClick={onOpenTracker}
              className="text-amber-300 hover:text-white transition-colors underline decoration-dashed text-xs cursor-pointer"
            >
              Track Order
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-amber-50 focus:outline-hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-600 via-orange-500 to-amber-400 flex items-center justify-center text-white font-extrabold text-xl shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform">
                HK
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-2xl tracking-tight text-slate-900 leading-none">
                  Heavy<span className="text-orange-600">Kart</span>
                </span>
                <span className="text-[10px] font-bold tracking-widest text-amber-700 uppercase mt-0.5">
                  Shop More, Pay Less!
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex flex-1 max-w-lg mx-6 relative">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search sarees, kurtis, electronics, jewelry..."
                value={filters.searchQuery}
                onChange={handleSearchChange}
                className="w-full bg-slate-100/80 hover:bg-slate-100 focus:bg-white text-slate-900 placeholder-slate-400 text-sm rounded-full py-2.5 pl-11 pr-10 border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-hidden transition-all shadow-inner"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
              {filters.searchQuery && (
                <button 
                  onClick={() => setFilters(prev => ({ ...prev, searchQuery: '' }))}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 p-0.5 rounded-full"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Search Toggle Mobile */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="md:hidden p-2.5 rounded-xl text-slate-700 hover:bg-slate-100"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Track Order Mobile Button */}
            <button
              onClick={onOpenTracker}
              className="hidden sm:flex md:hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-amber-50 border border-slate-200 transition-colors"
            >
              <Truck className="w-4 h-4 text-amber-600" />
              <span>Track</span>
            </button>

            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2.5 rounded-xl text-slate-700 hover:bg-rose-50 hover:text-rose-600 transition-colors"
              aria-label="Wishlist"
              title="Saved Items"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-xs animate-scale-in">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl text-slate-700 hover:bg-amber-50 hover:text-orange-600 transition-colors"
              aria-label="Shopping Cart"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-600 text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-xs animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Primary WhatsApp Direct CTA */}
            <a
              href={directChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-semibold text-xs sm:text-sm px-3.5 sm:px-4 py-2.5 rounded-full shadow-md shadow-emerald-600/25 transition-all hover:scale-[1.02] active:scale-95 ml-1"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span className="hidden xs:inline">Chat to Order</span>
              <span className="xs:hidden">Chat</span>
            </a>
          </div>

        </div>

        {/* Mobile Search Bar Expansion */}
        {searchOpen && (
          <div className="md:hidden pb-4 transition-all">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search sarees, kurtis, electronics..."
                value={filters.searchQuery}
                onChange={handleSearchChange}
                className="w-full bg-slate-100 text-slate-900 placeholder-slate-400 text-sm rounded-full py-2.5 pl-11 pr-10 border border-slate-300 outline-hidden"
                autoFocus
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
            </div>
          </div>
        )}

        {/* Category Navigation Bar (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 py-2 border-t border-slate-100 overflow-x-auto scrollbar-none">
          {CATEGORIES.map(cat => {
            const isActive = filters.category === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategorySelect(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-slate-900 text-amber-400 shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 shadow-xl animate-slide-down">
          <div className="flex items-center justify-between mb-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
            <span>Explore Categories</span>
            <button onClick={onOpenTracker} className="text-orange-600 flex items-center gap-1">
              <Truck className="w-3.5 h-3.5" /> Track Order
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => handleCategorySelect(cat.id)}
                className={`flex items-center gap-2 p-2.5 rounded-xl text-xs font-semibold text-left transition-all ${
                  filters.category === cat.id
                    ? 'bg-orange-50 text-orange-700 border border-orange-200'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="text-base">{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <span>Direct Order Helpline:</span>
            <a 
              href={directChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-emerald-600 flex items-center gap-1"
            >
              <MessageCircle className="w-3.5 h-3.5" /> {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
