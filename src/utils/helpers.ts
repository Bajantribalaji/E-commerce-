import { CartItem, OrderCheckoutForm, Product } from '../types';
import { WHATSAPP_NUMBER } from '../data/products';

export function formatINR(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}

export function calculateDiscount(price: number, originalPrice: number): number {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

/**
 * Creates a WhatsApp chat link with formatted pre-filled text
 */
export function createWhatsAppLink(message: string): string {
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
}

/**
 * Single product direct buy message
 */
export function buildSingleProductWhatsAppMessage(
  product: Product,
  selectedSize?: string,
  selectedColor?: string,
  customerName?: string
): string {
  const off = calculateDiscount(product.price, product.originalPrice);
  const sizeText = selectedSize ? `\n📏 Size: ${selectedSize}` : '';
  const colorText = selectedColor ? `\n🎨 Color: ${selectedColor}` : '';
  const nameText = customerName ? `My Name: ${customerName}\n` : '';

  return `Hi HeavyKart! I want to order this product:

🛍️ Product: ${product.name}
🏷️ Category: ${product.categoryName}${sizeText}${colorText}
⭐ Rating: ${product.rating}★ (${product.reviewsCount} reviews)
💰 Offer Price: ${formatINR(product.price)} (MRP: ${formatINR(product.originalPrice)}, ${off}% OFF)
💵 Cash on Delivery: Available at ${formatINR(product.codPrice)}

${nameText}Please confirm stock availability and share delivery details. Thanks!`;
}

/**
 * Cart checkout message for multiple items
 */
export function buildCartCheckoutWhatsAppMessage(
  cartItems: CartItem[],
  form: OrderCheckoutForm,
  pricing: {
    subtotal: number;
    shipping: number;
    couponDiscount: number;
    codCharge: number;
    total: number;
  }
): string {
  const itemList = cartItems
    .map((item, index) => {
      const sizeStr = item.selectedSize ? ` (Size: ${item.selectedSize})` : '';
      const colorStr = item.selectedColor ? ` (Color: ${item.selectedColor})` : '';
      return `${index + 1}. ${item.product.name}${sizeStr}${colorStr} x ${item.quantity} = ${formatINR(item.product.price * item.quantity)}`;
    })
    .join('\n');

  const couponText = pricing.couponDiscount > 0 ? `\n🏷️ Coupon Discount: -${formatINR(pricing.couponDiscount)}` : '';
  const codText = form.paymentMethod === 'cod' ? `\n🚚 COD Handling Fee: +${formatINR(pricing.codCharge)}` : '';

  return `🛒 NEW ORDER REQUEST - HeavyKart

👤 Customer Details:
• Name: ${form.fullName}
• Phone: ${form.phone}
• Shipping Address: ${form.address}, ${form.city} - ${form.pincode}
• Payment Choice: ${form.paymentMethod === 'cod' ? 'Cash on Delivery (COD)' : 'Prepaid / Online Payment'}
${form.notes ? `• Note: ${form.notes}\n` : ''}
📦 Order Items (${cartItems.length}):
${itemList}

💳 Price Breakdown:
• Items Subtotal: ${formatINR(pricing.subtotal)}${couponText}
• Shipping Charge: ${pricing.shipping === 0 ? 'FREE' : formatINR(pricing.shipping)}${codText}
-----------------------------
Total Payable: ${formatINR(pricing.total)}

Please accept this order and send dispatch tracking info!`;
}

/**
 * Support enquiry message
 */
export function buildSupportWhatsAppMessage(queryType?: string): string {
  if (queryType === 'tracking') {
    return `Hi HeavyKart Team! I want to check the delivery tracking status for my recent order.`;
  }
  if (queryType === 'bulk') {
    return `Hi HeavyKart Team! I am interested in bulk / wholesale purchasing. Please share catalog details.`;
  }
  return `Hi HeavyKart Team! I have a query regarding products and delivery. Please assist me.`;
}
