import React from 'react';
import { X, Heart, Trash2, MessageCircle, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { formatINR, createWhatsAppLink, buildSingleProductWhatsAppMessage } from '../utils/helpers';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  onClose,
  wishlist,
  onRemoveFromWishlist,
  onAddToCart,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div 
        className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-slate-100 max-h-[90vh] flex flex-col my-auto"
        onClick={e => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            <h2 className="font-display font-bold text-lg">Your Saved Wishlist</h2>
            <span className="bg-rose-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {wishlist.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto flex-1">
          {wishlist.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-14 h-14 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto text-2xl">
                ♡
              </div>
              <h3 className="font-bold text-slate-900 text-base">Your wishlist is empty</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Tap the heart icon on any saree or product card to save it for later.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {wishlist.map(product => {
                const orderMsg = buildSingleProductWhatsAppMessage(product);
                const orderUrl = createWhatsAppLink(orderMsg);

                return (
                  <div
                    key={product.id}
                    className="flex gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200 relative group"
                  >
                    <img
                      src={product.frontImage}
                      alt={product.name}
                      className="w-20 h-24 object-cover object-top rounded-xl bg-white shrink-0"
                    />

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-slate-900 text-xs sm:text-sm line-clamp-2">
                          {product.name}
                        </h4>
                        <p className="font-extrabold text-slate-900 text-sm mt-1">
                          {formatINR(product.price)}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 mt-2">
                        <a
                          href={orderUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] py-1.5 rounded-lg shadow-xs"
                        >
                          <MessageCircle className="w-3 h-3" />
                          <span>Buy</span>
                        </a>

                        <button
                          onClick={() => onAddToCart(product)}
                          className="p-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-xs"
                          title="Add to Cart"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => onRemoveFromWishlist(product)}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                          title="Remove from Wishlist"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
