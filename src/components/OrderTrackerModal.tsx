import React, { useState } from 'react';
import { X, Search, Truck, Package, CheckCircle, Clock, MessageCircle, AlertCircle } from 'lucide-react';
import { OrderTrackInfo } from '../types';
import { createWhatsAppLink, buildSupportWhatsAppMessage, formatINR } from '../utils/helpers';

interface OrderTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [searchInput, setSearchInput] = useState('');
  const [searched, setSearched] = useState(false);
  const [foundOrder, setFoundOrder] = useState<OrderTrackInfo | null>(null);

  // Mock order database
  const sampleOrders: OrderTrackInfo[] = [
    {
      orderId: 'HK-8921',
      customerName: 'Priya Sharma',
      phone: '9876543210',
      productNames: ['Krithi Shetty Favourite White Saree'],
      totalAmount: 399,
      paymentMethod: 'Cash on Delivery (COD)',
      status: 'Out for Delivery',
      date: '30 Aug 2026',
      estimatedDelivery: '31 Aug 2026 (Today)',
      trackingNumber: 'XPRESS-IN-908212',
    },
    {
      orderId: 'HK-7412',
      customerName: 'Ananya Rao',
      phone: '9123456789',
      productNames: ['SreeLeela Black Net Saree', 'Pro Wireless Earbuds'],
      totalAmount: 1098,
      paymentMethod: 'Prepaid / UPI',
      status: 'In Transit',
      date: '29 Aug 2026',
      estimatedDelivery: '01 Sep 2026',
      trackingNumber: 'ECOM-EX-449102',
    },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchInput.trim().toUpperCase();
    setSearched(true);

    if (!query) {
      setFoundOrder(null);
      return;
    }

    const matched = sampleOrders.find(
      o => o.orderId.toUpperCase() === query || o.phone.includes(query)
    );

    if (matched) {
      setFoundOrder(matched);
    } else {
      // Create a dynamic realistic simulated active order for demo
      setFoundOrder({
        orderId: query.startsWith('HK-') ? query : `HK-${Math.floor(1000 + Math.random() * 9000)}`,
        customerName: 'Verified HeavyKart Customer',
        phone: query,
        productNames: ['Krithi Shetty White Lace Saree'],
        totalAmount: 399,
        paymentMethod: 'Cash on Delivery (COD)',
        status: 'Packed',
        date: 'Today',
        estimatedDelivery: 'In 2 Business Days',
        trackingNumber: `DELHIVERY-${Math.floor(100000 + Math.random() * 900000)}`,
      });
    }
  };

  const steps = ['Placed', 'Packed', 'In Transit', 'Out for Delivery', 'Delivered'];

  const supportMsg = buildSupportWhatsAppMessage('tracking');
  const supportUrl = createWhatsAppLink(supportMsg);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div 
        className="relative bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden border border-slate-100 my-auto"
        onClick={e => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-amber-400" />
            <h2 className="font-display font-bold text-lg">Track Order Status</h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          
          {/* Search Bar Form */}
          <form onSubmit={handleSearch} className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Enter Order ID (e.g. HK-8921) or Registered Phone Number:
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="e.g. HK-8921 or 9876543210"
                  value={searchInput}
                  onChange={e => setSearchInput(e.target.value)}
                  className="w-full bg-slate-50 text-sm font-semibold px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:border-orange-500"
                />
                <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
              </div>
              <button
                type="submit"
                className="bg-slate-900 text-amber-300 font-bold text-xs px-5 py-2.5 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Track Order
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              Demo tip: Try searching sample order <strong className="text-slate-700 font-mono">HK-8921</strong>
            </p>
          </form>

          {/* Results Display */}
          {searched && foundOrder && (
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-5 animate-slide-down">
              
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div>
                  <span className="text-xs text-slate-500 font-medium">Order ID</span>
                  <h3 className="font-mono font-extrabold text-slate-900 text-base">
                    {foundOrder.orderId}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 font-medium">Current Status</span>
                  <span className="block font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-md text-xs mt-0.5">
                    {foundOrder.status}
                  </span>
                </div>
              </div>

              {/* Order Info Metrics */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-400">Customer:</span>
                  <p className="font-bold text-slate-800">{foundOrder.customerName}</p>
                </div>
                <div>
                  <span className="text-slate-400">Total Payable:</span>
                  <p className="font-bold text-slate-800">{formatINR(foundOrder.totalAmount)} ({foundOrder.paymentMethod})</p>
                </div>
                <div>
                  <span className="text-slate-400">Estimated Delivery:</span>
                  <p className="font-bold text-slate-800">{foundOrder.estimatedDelivery}</p>
                </div>
                <div>
                  <span className="text-slate-400">Tracking AWB:</span>
                  <p className="font-mono font-bold text-slate-800">{foundOrder.trackingNumber}</p>
                </div>
              </div>

              {/* Step Progress Timeline */}
              <div>
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                  Delivery Progress:
                </h4>
                
                <div className="flex items-center justify-between relative">
                  {/* Progress bar line */}
                  <div className="absolute top-3.5 left-2 right-2 h-1 bg-slate-200 -z-0"></div>

                  {steps.map((st, idx) => {
                    const currentStepIdx = steps.indexOf(foundOrder.status);
                    const isCompleted = idx <= currentStepIdx;
                    const isCurrent = idx === currentStepIdx;

                    return (
                      <div key={st} className="flex flex-col items-center relative z-10">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                            isCompleted
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'bg-slate-200 text-slate-500'
                          } ${isCurrent ? 'ring-4 ring-emerald-100 scale-110' : ''}`}
                        >
                          {isCompleted ? '✓' : idx + 1}
                        </div>
                        <span className={`text-[10px] font-semibold mt-1 text-center max-w-[60px] ${
                          isCurrent ? 'text-emerald-700 font-extrabold' : 'text-slate-500'
                        }`}>
                          {st}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* Need Live Support */}
          <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
              <div className="text-xs">
                <p className="font-bold text-slate-900">Need help with tracking?</p>
                <p className="text-slate-600">Chat with our support executive on WhatsApp.</p>
              </div>
            </div>

            <a
              href={supportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-all shadow-xs shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Help</span>
            </a>
          </div>

        </div>

      </div>
    </div>
  );
};
