import React from 'react';
import { MessageCircle, ShieldCheck, Truck, Phone, Mail, MapPin, Heart } from 'lucide-react';
import { CATEGORIES, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/products';
import { createWhatsAppLink, buildSupportWhatsAppMessage } from '../utils/helpers';
import { CategoryId } from '../types';

interface FooterProps {
  onSelectCategory: (catId: CategoryId) => void;
  onOpenTracker: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onOpenTracker }) => {
  const directChatUrl = createWhatsAppLink(buildSupportWhatsAppMessage());

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 via-orange-500 to-amber-400 flex items-center justify-center text-white font-extrabold text-xl shadow-md">
                HK
              </div>
              <span className="font-display font-extrabold text-2xl tracking-tight text-white">
                Heavy<span className="text-orange-500">Kart</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Shop More, Pay Less! Every product is quality inspected and confirmed by our team on WhatsApp. 100% Cash on Delivery available across India.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={directChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-full transition-colors shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-white/20" />
                <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Quick Category Links */}
          <div>
            <h4 className="font-bold text-white text-sm mb-4 uppercase tracking-wider">
              Popular Categories
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              {CATEGORIES.slice(1).map(cat => (
                <li key={cat.id}>
                  <button
                    onClick={() => onSelectCategory(cat.id)}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care Links */}
          <div>
            <h4 className="font-bold text-white text-sm mb-4 uppercase tracking-wider">
              Customer Support
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li>
                <button onClick={onOpenTracker} className="hover:text-amber-400 transition-colors">
                  Track Delivery Status
                </button>
              </li>
              <li>
                <a href="#products-section" className="hover:text-amber-400 transition-colors">
                  Today's Hot Deals
                </a>
              </li>
              <li>
                <a href={directChatUrl} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
                  Size & Fabric Assistance
                </a>
              </li>
              <li>
                <a href={directChatUrl} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
                  Bulk / Wholesale Enquiries
                </a>
              </li>
              <li>
                <a href={directChatUrl} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
                  7-Day Return & Exchange
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-bold text-white text-sm mb-4 uppercase tracking-wider">
              Warehouse Contact
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <span>HeavyKart Commerce Center, Surat & Hyderabad, India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{WHATSAPP_DISPLAY}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span>support@heavykart.shop</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} HeavyKart. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made for smart shoppers who hate complicated checkouts <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
          </p>
        </div>

      </div>
    </footer>
  );
};
