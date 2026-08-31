import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  MessageCircle, 
  ShoppingBag, 
  Tag, 
  ShieldCheck, 
  Truck, 
  ArrowRight,
  Check
} from 'lucide-react';
import { CartItem, OrderCheckoutForm } from '../types';
import { 
  formatINR, 
  createWhatsAppLink, 
  buildCartCheckoutWhatsAppMessage 
} from '../utils/helpers';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number, size?: string) => void;
  onRemoveItem: (productId: string, size?: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  if (!isOpen) return null;

  // Checkout Form State
  const [form, setForm] = useState<OrderCheckoutForm>({
    fullName: '',
    phone: '',
    address: '',
    pincode: '',
    city: '',
    paymentMethod: 'cod',
    notes: '',
    appliedCoupon: '',
  });

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  // Calculations
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  let shipping = subtotal >= 999 || subtotal === 0 ? 0 : 70;
  let couponDiscount = couponApplied ? 50 : 0;
  let codCharge = form.paymentMethod === 'cod' ? 40 : 0;
  let total = Math.max(0, subtotal + shipping + codCharge - couponDiscount);

  const handleApplyCoupon = () => {
    setCouponError('');
    if (couponInput.trim().toUpperCase() === 'HEAVY50') {
      setCouponApplied(true);
      setForm(prev => ({ ...prev, appliedCoupon: 'HEAVY50' }));
    } else if (couponInput.trim().toUpperCase() === 'FESTIVE100') {
      setCouponApplied(true);
      setForm(prev => ({ ...prev, appliedCoupon: 'FESTIVE100' }));
    } else {
      setCouponError('Invalid Coupon! Try code "HEAVY50" for ₹50 OFF.');
    }
  };

  const handleWhatsAppCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.phone || !form.address) {
      alert('Please fill in your Name, Phone Number, and Delivery Address to continue.');
      return;
    }

    const pricing = {
      subtotal,
      shipping,
      couponDiscount,
      codCharge,
      total,
    };

    const msg = buildCartCheckoutWhatsAppMessage(cartItems, form, pricing);
    const link = createWhatsAppLink(msg);
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs flex justify-end animate-fade-in">
      <div 
        className="relative bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between animate-slide-left"
        onClick={e => e.stopPropagation()}
      >
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h2 className="font-display font-bold text-lg">Your Shopping Bag</h2>
            <span className="bg-amber-400 text-slate-900 text-xs font-bold px-2 py-0.5 rounded-full">
              {cartItems.reduce((a, b) => a + b.quantity, 0)}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          
          {cartItems.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto text-2xl shadow-inner">
                🛒
              </div>
              <h3 className="font-bold text-slate-900 text-lg">Your cart is empty</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Explore our sarees, fashion, and tech deals to add items to your cart.
              </p>
              <button
                onClick={onClose}
                className="inline-flex items-center gap-2 bg-slate-900 text-amber-300 font-bold text-xs px-5 py-2.5 rounded-full hover:bg-slate-800 transition-all"
              >
                <span>Browse Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              {/* Item List */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs text-slate-500 font-semibold border-b border-slate-100 pb-2">
                  <span>Selected Items ({cartItems.length})</span>
                  <button onClick={onClearCart} className="text-rose-600 hover:underline">
                    Clear All
                  </button>
                </div>

                {cartItems.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${item.selectedSize || 'default'}-${idx}`}
                    className="flex gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100 relative group"
                  >
                    <img
                      src={item.product.frontImage}
                      alt={item.product.name}
                      className="w-16 h-20 object-cover object-top rounded-xl bg-white shrink-0"
                    />

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-slate-900 text-xs sm:text-sm line-clamp-1">
                          {item.product.name}
                        </h4>
                        {(item.selectedSize || item.selectedColor) && (
                          <p className="text-[11px] text-slate-500">
                            {item.selectedSize && `Size: ${item.selectedSize}`}
                            {item.selectedSize && item.selectedColor && ' | '}
                            {item.selectedColor && `Color: ${item.selectedColor}`}
                          </p>
                        )}
                        <p className="font-extrabold text-slate-900 text-sm mt-1">
                          {formatINR(item.product.price)}
                        </p>
                      </div>

                      {/* Stepper */}
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center border border-slate-200 bg-white rounded-lg p-0.5">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, -1, item.selectedSize)}
                            className="p-1 text-slate-600 hover:bg-slate-100 rounded-md"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-bold text-slate-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, 1, item.selectedSize)}
                            className="p-1 text-slate-600 hover:bg-slate-100 rounded-md"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.product.id, item.selectedSize)}
                          className="p-1 text-rose-500 hover:bg-rose-50 rounded-lg ml-auto"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coupon Code Box */}
              <div className="bg-amber-50/80 p-3.5 rounded-2xl border border-amber-200/80">
                <div className="flex items-center gap-2 mb-2 text-xs font-bold text-slate-800">
                  <Tag className="w-4 h-4 text-orange-600" />
                  <span>Have a Promo Coupon?</span>
                </div>
                
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Try 'HEAVY50'"
                    value={couponInput}
                    onChange={e => setCouponInput(e.target.value)}
                    className="flex-1 bg-white uppercase text-xs font-mono font-bold px-3 py-2 rounded-xl border border-amber-300 focus:outline-hidden"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    className="bg-slate-900 text-amber-300 text-xs font-bold px-4 py-2 rounded-xl hover:bg-slate-800 transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-[11px] text-rose-600 mt-1">{couponError}</p>}
                {couponApplied && (
                  <p className="text-[11px] text-emerald-700 font-bold mt-1 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Coupon Applied! You saved ₹50.
                  </p>
                )}
              </div>

              {/* Delivery Details Form */}
              <form onSubmit={handleWhatsAppCheckout} className="space-y-3 pt-2">
                <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                  Customer Delivery Information:
                </h4>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <input
                      type="text"
                      placeholder="Full Name *"
                      required
                      value={form.fullName}
                      onChange={e => setForm(prev => ({ ...prev, fullName: e.target.value }))}
                      className="w-full bg-slate-50 text-xs px-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="WhatsApp Phone *"
                      required
                      value={form.phone}
                      onChange={e => setForm(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full bg-slate-50 text-xs px-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    placeholder="Full House Address & Street *"
                    required
                    value={form.address}
                    onChange={e => setForm(prev => ({ ...prev, address: e.target.value }))}
                    className="w-full bg-slate-50 text-xs px-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <input
                      type="text"
                      placeholder="City *"
                      required
                      value={form.city}
                      onChange={e => setForm(prev => ({ ...prev, city: e.target.value }))}
                      className="w-full bg-slate-50 text-xs px-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Pincode *"
                      required
                      value={form.pincode}
                      onChange={e => setForm(prev => ({ ...prev, pincode: e.target.value }))}
                      className="w-full bg-slate-50 text-xs px-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden"
                    />
                  </div>
                </div>

                {/* Payment Method Option */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1.5">
                    Select Payment Preference:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setForm(prev => ({ ...prev, paymentMethod: 'cod' }))}
                      className={`p-2 rounded-xl border text-xs font-bold text-center cursor-pointer ${
                        form.paymentMethod === 'cod'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-500'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      💵 Cash on Delivery (COD)
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm(prev => ({ ...prev, paymentMethod: 'prepaid' }))}
                      className={`p-2 rounded-xl border text-xs font-bold text-center cursor-pointer ${
                        form.paymentMethod === 'prepaid'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-500'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      💳 Prepaid / Online Pay
                    </button>
                  </div>
                </div>
              </form>
            </>
          )}

        </div>

        {/* Drawer Footer Bill Summary & WhatsApp Checkout CTA */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
            
            {/* Bill Summary */}
            <div className="space-y-1.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-semibold text-slate-900">{formatINR(subtotal)}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Coupon Savings</span>
                  <span>-{formatINR(couponDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span className="font-semibold text-slate-900">
                  {shipping === 0 ? 'FREE' : formatINR(shipping)}
                </span>
              </div>
              {form.paymentMethod === 'cod' && (
                <div className="flex justify-between">
                  <span>COD Handling Fee</span>
                  <span className="font-semibold text-slate-900">{formatINR(codCharge)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                <span>Total Amount</span>
                <span className="text-orange-600">{formatINR(total)}</span>
              </div>
            </div>

            {/* Giant WhatsApp Order CTA */}
            <button
              onClick={handleWhatsAppCheckout}
              className="w-full inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-extrabold text-base py-3.5 px-4 rounded-2xl shadow-lg shadow-emerald-600/30 transition-all hover:scale-[1.01] active:scale-98 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 fill-white/20" />
              <span>Place Order on WhatsApp</span>
            </button>

            <p className="text-[10px] text-center text-slate-400">
              Pre-fills your cart breakdown & address into WhatsApp chat.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};
