import React, { useState } from 'react';
import { 
  Heart, 
  MessageCircle, 
  ShoppingBag, 
  Eye, 
  Star, 
  Clock, 
  ShieldCheck,
  Check
} from 'lucide-react';
import { Product } from '../types';
import { 
  calculateDiscount, 
  formatINR, 
  createWhatsAppLink, 
  buildSingleProductWhatsAppMessage 
} from '../utils/helpers';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, size?: string) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
}) => {
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product.sizes ? product.sizes[0] : undefined
  );
  const [isHovered, setIsHovered] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const discountPercent = calculateDiscount(product.price, product.originalPrice);

  const handleBuyWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const msg = buildSingleProductWhatsAppMessage(product, selectedSize);
    const link = createWhatsAppLink(msg);
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedSize);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1200);
  };

  return (
    <div 
      className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-amber-300 transition-all duration-300 flex flex-col h-full cursor-pointer relative"
      onClick={() => onQuickView(product)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Image Preview Container */}
      <div className="relative aspect-4/5 bg-slate-100 overflow-hidden">
        
        {/* Main Image with Front/Back Hover Flip */}
        <img
          src={isHovered && product.backImage ? product.backImage : product.frontImage}
          alt={product.name}
          className="w-full h-full object-cover object-top transition-all duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Top Overlay Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span className="bg-slate-900 text-amber-300 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-xs tracking-wider uppercase">
              {product.badge}
            </span>
          )}
          {discountPercent > 0 && (
            <span className="bg-rose-600 text-white font-extrabold text-[11px] px-2 py-0.5 rounded-md shadow-xs w-max">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Favorite Wishlist Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md shadow-sm transition-all cursor-pointer z-10 ${
            isWishlisted
              ? 'bg-rose-500 text-white scale-110'
              : 'bg-white/80 text-slate-600 hover:bg-white hover:text-rose-500'
          }`}
          aria-label="Add to Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
        </button>

        {/* Bottom Image Deal Timer (if available) */}
        {product.dealTimer && (
          <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-slate-900/85 backdrop-blur-md text-amber-300 text-[11px] font-bold py-1 px-2.5 rounded-lg flex items-center justify-between border border-white/10 z-10">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" /> Deal Ends:
            </span>
            <span className="font-mono text-white tracking-wider">{product.dealTimer}</span>
          </div>
        )}

        {/* Quick View Button Hover Overlay */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="absolute inset-x-4 bottom-12 bg-white/90 hover:bg-white text-slate-900 font-semibold text-xs py-2 rounded-xl shadow-lg flex items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10"
        >
          <Eye className="w-3.5 h-3.5 text-orange-600" />
          <span>Quick View Details</span>
        </button>

      </div>

      {/* Product Content Body */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between gap-2 text-xs mb-1">
            <span className="font-bold text-orange-600 uppercase tracking-wider text-[11px]">
              {product.categoryName}
            </span>
            <span className="flex items-center gap-1 font-bold text-slate-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/60">
              <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
              <span>{product.rating}</span>
              <span className="text-slate-400 font-normal">({product.reviewsCount})</span>
            </span>
          </div>

          {/* Product Title */}
          <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug line-clamp-2 group-hover:text-orange-600 transition-colors">
            {product.name}
          </h3>

          {/* Optional Size Chips */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-2.5 flex items-center gap-1 overflow-x-auto scrollbar-none py-0.5" onClick={e => e.stopPropagation()}>
              <span className="text-[10px] text-slate-400 font-bold uppercase mr-1">Size:</span>
              {product.sizes.map((sz, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedSize(sz)}
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-md border transition-all cursor-pointer ${
                    selectedSize === sz
                      ? 'bg-slate-900 text-amber-300 border-slate-900'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Pricing & Actions Section */}
        <div className="pt-2 border-t border-slate-100">
          
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-display font-extrabold text-xl text-slate-900">
                  {formatINR(product.price)}
                </span>
                <span className="text-slate-400 text-xs line-through">
                  {formatINR(product.originalPrice)}
                </span>
              </div>
              {product.codAvailable && (
                <p className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-600 inline" />
                  <span>COD: {formatINR(product.codPrice)}</span>
                </p>
              )}
            </div>

            <button
              onClick={handleAddToCartClick}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                addedAnimation
                  ? 'bg-emerald-600 text-white border-emerald-600 scale-105'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200'
              }`}
              title="Add to Cart"
            >
              {addedAnimation ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
            </button>
          </div>

          {/* Primary WhatsApp Order CTA */}
          <button
            onClick={handleBuyWhatsApp}
            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-bold text-xs py-2.5 px-3 rounded-xl transition-all shadow-sm shadow-emerald-600/20 active:scale-98 cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-white/20" />
            <span>Buy on WhatsApp</span>
          </button>

        </div>

      </div>
    </div>
  );
};
