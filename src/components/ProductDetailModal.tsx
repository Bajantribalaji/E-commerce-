import React, { useState } from 'react';
import { 
  X, 
  MessageCircle, 
  ShoppingBag, 
  Heart, 
  Star, 
  Check, 
  ShieldCheck, 
  Truck, 
  Clock, 
  Sparkles,
  Share2
} from 'lucide-react';
import { Product } from '../types';
import { 
  calculateDiscount, 
  formatINR, 
  createWhatsAppLink, 
  buildSingleProductWhatsAppMessage 
} from '../utils/helpers';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, size?: string, color?: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
}) => {
  if (!product) return null;

  const [activeImage, setActiveImage] = useState<string>(product.frontImage);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product.sizes ? product.sizes[0] : undefined
  );
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product.colors ? product.colors[0] : undefined
  );
  const [customerName, setCustomerName] = useState<string>('');
  const [addedSuccess, setAddedSuccess] = useState(false);

  const discountPercent = calculateDiscount(product.price, product.originalPrice);

  const directOrderMessage = buildSingleProductWhatsAppMessage(
    product,
    selectedSize,
    selectedColor,
    customerName.trim()
  );
  const directOrderUrl = createWhatsAppLink(directOrderMessage);

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, selectedColor);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 1500);
  };

  const images = [product.frontImage, product.backImage].filter(Boolean) as string[];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div 
        className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden border border-slate-100 max-h-[92vh] flex flex-col md:flex-row my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-700 shadow-md flex items-center justify-center transition-transform hover:scale-110 cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Image Gallery */}
        <div className="md:w-1/2 bg-slate-50 p-6 flex flex-col justify-between border-r border-slate-100">
          
          <div className="relative aspect-4/5 rounded-2xl overflow-hidden bg-white shadow-inner mb-4">
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover object-top transition-all duration-300"
            />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
              {product.badge && (
                <span className="bg-slate-900 text-amber-300 font-bold text-xs px-3 py-1 rounded-full shadow-xs">
                  {product.badge}
                </span>
              )}
              {discountPercent > 0 && (
                <span className="bg-rose-600 text-white font-extrabold text-xs px-2.5 py-0.5 rounded-md shadow-xs w-max">
                  {discountPercent}% OFF
                </span>
              )}
            </div>

            <button
              onClick={() => onToggleWishlist(product)}
              className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md shadow-md transition-all cursor-pointer ${
                isWishlisted ? 'bg-rose-500 text-white' : 'bg-white/80 text-slate-700 hover:text-rose-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-white' : ''}`} />
            </button>
          </div>

          {/* Thumbnail Gallery Row */}
          {images.length > 1 && (
            <div className="flex items-center gap-3">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImage === img ? 'border-orange-500 scale-105 shadow-md' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}

          {/* Trust Guarantees */}
          <div className="mt-4 pt-4 border-t border-slate-200/60 grid grid-cols-2 gap-2 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>100% Quality Inspected</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Ships in 24 Hours</span>
            </div>
          </div>

        </div>

        {/* Right Column: Details & Order Builder */}
        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto max-h-[80vh] md:max-h-[92vh] flex flex-col justify-between">
          <div>
            {/* Category & Rating */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">
                {product.categoryName}
              </span>
              <span className="flex items-center gap-1 font-bold text-slate-800 bg-amber-100 px-2.5 py-1 rounded-md text-xs">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span>{product.rating}</span>
                <span className="text-slate-500 font-normal">({product.reviewsCount} reviews)</span>
              </span>
            </div>

            {/* Title */}
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 leading-snug mb-4">
              {product.name}
            </h2>

            {/* Price Row */}
            <div className="bg-amber-50/80 p-4 rounded-2xl border border-amber-200/60 mb-6">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="font-display font-extrabold text-3xl text-slate-900">
                  {formatINR(product.price)}
                </span>
                <span className="text-slate-400 text-base line-through">
                  {formatINR(product.originalPrice)}
                </span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md ml-auto">
                  Save {formatINR(product.originalPrice - product.price)} ({discountPercent}% OFF)
                </span>
              </div>
              <p className="text-xs text-slate-600 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Cash on Delivery: <strong className="text-slate-900">{formatINR(product.codPrice)}</strong></span>
              </p>
            </div>

            {/* Size Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Select Size:
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sz, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        selectedSize === sz
                          ? 'bg-slate-900 text-amber-300 border-slate-900 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color Selector */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Select Color:
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((clr, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedColor(clr)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                        selectedColor === clr
                          ? 'bg-orange-50 text-orange-700 border-orange-400 font-bold'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {clr}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Customer Name Input (Optional) */}
            <div className="mb-6">
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Your Name (Optional for WhatsApp Order):
              </label>
              <input
                type="text"
                placeholder="e.g. Priya Sharma"
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
                className="w-full bg-slate-50 text-sm px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-orange-500"
              />
            </div>

            {/* Description & Feature Bullets */}
            <div className="mb-6">
              <h4 className="font-bold text-slate-900 text-sm mb-2">Product Overview:</h4>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-3">
                {product.description}
              </p>
              <ul className="space-y-1.5">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="text-xs text-slate-600 flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 border-t border-slate-200 space-y-3">
            <a
              href={directOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base py-3.5 px-6 rounded-2xl shadow-lg shadow-emerald-600/30 transition-all hover:scale-[1.01] active:scale-98"
            >
              <MessageCircle className="w-5 h-5 fill-white/20" />
              <span>Order This Item on WhatsApp</span>
            </a>

            <button
              onClick={handleAddToCart}
              className={`w-full inline-flex items-center justify-center gap-2 font-bold text-sm py-3 px-6 rounded-2xl border transition-all cursor-pointer ${
                addedSuccess
                  ? 'bg-slate-900 text-amber-300 border-slate-900'
                  : 'bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{addedSuccess ? 'Added to Cart ✓' : 'Add to Shopping Cart'}</span>
            </button>

            <p className="text-[11px] text-center text-slate-400">
              Clicking "Order on WhatsApp" launches a chat with product details pre-filled.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
