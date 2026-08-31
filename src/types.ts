export type CategoryId = 
  | 'all'
  | 'saree'
  | 'lehenga'
  | 'kurti'
  | 'western'
  | 'jewelry'
  | 'electronics'
  | 'home';

export interface Category {
  id: CategoryId;
  name: string;
  icon: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  categoryName: string;
  frontImage: string;
  backImage?: string;
  price: number;
  originalPrice: number;
  codPrice: number;
  rating: number;
  reviewsCount: string;
  badge?: 'Bestseller' | 'Trending' | 'Hot Deal' | 'New' | 'Top Rated';
  dealTimer?: string;
  sizes?: string[];
  colors?: string[];
  description: string;
  features: string[];
  inStock: boolean;
  codAvailable: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface FilterState {
  category: CategoryId;
  searchQuery: string;
  priceMax: number;
  minRating: number;
  codOnly: boolean;
  sortBy: 'popular' | 'price-low' | 'price-high' | 'rating' | 'discount';
}

export interface OrderCheckoutForm {
  fullName: string;
  phone: string;
  address: string;
  pincode: string;
  city: string;
  paymentMethod: 'cod' | 'prepaid';
  notes?: string;
  appliedCoupon?: string;
}

export interface OrderTrackInfo {
  orderId: string;
  customerName: string;
  phone: string;
  productNames: string[];
  totalAmount: number;
  paymentMethod: string;
  status: 'Placed' | 'Packed' | 'In Transit' | 'Out for Delivery' | 'Delivered';
  date: string;
  estimatedDelivery: string;
  trackingNumber: string;
}
