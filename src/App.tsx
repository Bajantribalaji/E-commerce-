import React, { useState, useEffect, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { TrustStrip } from './components/TrustStrip';
import { CategoryFilter } from './components/CategoryFilter';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistModal } from './components/WishlistModal';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { HowItWorks } from './components/HowItWorks';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { RecentSalesTicker } from './components/RecentSalesTicker';
import { WhatsAppFloat } from './components/WhatsAppFloat';

import { CategoryId, FilterState, Product, CartItem } from './types';
import { PRODUCTS } from './data/products';
import { calculateDiscount } from './utils/helpers';
import { Sparkles, MessageCircle, ShoppingBag, Heart, Check, RefreshCw } from 'lucide-react';

export default function App() {
  // Cart & Wishlist Persistent State
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('hk_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('hk_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Filter State
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    searchQuery: '',
    priceMax: 5000,
    minRating: 0,
    codOnly: false,
    sortBy: 'popular',
  });

  // Modals & Drawers State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [trackerOpen, setTrackerOpen] = useState(false);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('hk_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('hk_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Cart Operations
  const handleAddToCart = (product: Product, size?: string, color?: string) => {
    setCartItems(prev => {
      const existingIdx = prev.findIndex(
        i => i.product.id === product.id && i.selectedSize === size && i.selectedColor === color
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      }
      return [...prev, { product, quantity: 1, selectedSize: size, selectedColor: color }];
    });
    showToast(`Added "${product.name.slice(0, 24)}..." to Cart!`);
  };

  const handleUpdateCartQuantity = (productId: string, delta: number, size?: string) => {
    setCartItems(prev => {
      return prev
        .map(item => {
          if (item.product.id === productId && item.selectedSize === size) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveFromCart = (productId: string, size?: string) => {
    setCartItems(prev => prev.filter(i => !(i.product.id === productId && i.selectedSize === size)));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Wishlist Operations
  const handleToggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const exists = prev.some(p => p.id === product.id);
      if (exists) {
        showToast(`Removed from Wishlist`);
        return prev.filter(p => p.id !== product.id);
      } else {
        showToast(`Saved "${product.name.slice(0, 24)}..." to Wishlist!`);
        return [...prev, product];
      }
    });
  };

  // Filtering & Sorting Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      // Category filter
      if (filters.category !== 'all' && p.category !== filters.category) return false;

      // Price filter
      if (p.price > filters.priceMax) return false;

      // Rating filter
      if (filters.minRating > 0 && p.rating < filters.minRating) return false;

      // COD filter
      if (filters.codOnly && !p.codAvailable) return false;

      // Search Query
      if (filters.searchQuery.trim() !== '') {
        const q = filters.searchQuery.toLowerCase().trim();
        const nameMatch = p.name.toLowerCase().includes(q);
        const catMatch = p.categoryName.toLowerCase().includes(q);
        const descMatch = p.description.toLowerCase().includes(q);
        if (!nameMatch && !catMatch && !descMatch) return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-low') return a.price - b.price;
      if (filters.sortBy === 'price-high') return b.price - a.price;
      if (filters.sortBy === 'rating') return b.rating - a.rating;
      if (filters.sortBy === 'discount') {
        const offA = calculateDiscount(a.price, a.originalPrice);
        const offB = calculateDiscount(b.price, b.originalPrice);
        return offB - offA;
      }
      return 0; // default 'popular'
    });
  }, [filters]);

  const handleSelectProduct = (productId: string) => {
    const found = PRODUCTS.find(p => p.id === productId);
    if (found) {
      setSelectedProduct(found);
    }
  };

  const handleCategorySelect = (catId: CategoryId) => {
    setFilters(prev => ({ ...prev, category: catId }));
    const el = document.getElementById('products-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-[#fff9f3] min-h-screen text-slate-800 font-sans antialiased selection:bg-orange-500 selection:text-white">
      
      {/* Toast Feedback Popup */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-slate-900 text-white font-semibold text-xs sm:text-sm px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-2.5 animate-slide-left">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Navbar */}
      <Navbar
        cartCount={cartItems.reduce((a, b) => a + b.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenTracker={() => setTrackerOpen(true)}
        filters={filters}
        setFilters={setFilters}
      />

      {/* Hero Banner Showcase */}
      <HeroBanner
        onExploreClick={() => {
          const el = document.getElementById('products-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onSelectProduct={handleSelectProduct}
      />

      {/* Value Proposition Trust Strip */}
      <TrustStrip />

      {/* Main Catalog Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <CategoryFilter
          filters={filters}
          setFilters={setFilters}
          totalProductsCount={filteredProducts.length}
        />

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-xs my-8 space-y-4">
            <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto text-3xl">
              🔍
            </div>
            <h3 className="font-display font-bold text-slate-900 text-xl">
              No matching products found
            </h3>
            <p className="text-slate-500 text-sm max-w-sm mx-auto">
              Try adjusting your search terms, price slider, or selecting a different category.
            </p>
            <button
              onClick={() => setFilters({
                category: 'all',
                searchQuery: '',
                priceMax: 5000,
                minRating: 0,
                codOnly: false,
                sortBy: 'popular',
              })}
              className="inline-flex items-center gap-2 bg-slate-900 text-amber-300 font-bold text-xs px-5 py-2.5 rounded-full hover:bg-slate-800 transition-all cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" /> Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mb-12">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.some(p => p.id === product.id)}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                onQuickView={setSelectedProduct}
              />
            ))}
          </div>
        )}

        {/* How Ordering Works 3-Step Guide */}
        <HowItWorks />

        {/* FAQ Accordion Section */}
        <FAQSection />

      </main>

      {/* Footer */}
      <Footer
        onSelectCategory={handleCategorySelect}
        onOpenTracker={() => setTrackerOpen(true)}
      />

      {/* Modals and Overlays */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        isWishlisted={selectedProduct ? wishlist.some(p => p.id === selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />

      <WishlistModal
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlist={wishlist}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <OrderTrackerModal
        isOpen={trackerOpen}
        onClose={() => setTrackerOpen(false)}
      />

      {/* Floating Elements */}
      <RecentSalesTicker />
      <WhatsAppFloat />

    </div>
  );
}
