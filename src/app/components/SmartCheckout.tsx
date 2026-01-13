import { useState } from 'react';
import { ArrowLeft, Minus, Plus, MapPin, Bike, ShoppingBag, Utensils } from 'lucide-react';
import type { CartItem } from '@/app/App';

type DeliveryMode = 'delivery' | 'pickup' | 'dinein';

interface SmartCheckoutProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  totalPrice: number;
  onBack: () => void;
  onPlaceOrder: () => void;
}

const mahallahOptions = [
  'Mahallah Uthman',
  'Mahallah Ali',
  'Mahallah Bilal',
  'Mahallah Aminah',
  'Mahallah Nusaibah',
  'Mahallah Fatimah',
];

export function SmartCheckout({
  cartItems,
  onUpdateQuantity,
  totalPrice,
  onBack,
  onPlaceOrder,
}: SmartCheckoutProps) {
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('delivery');
  const [selectedMahallah, setSelectedMahallah] = useState(mahallahOptions[0]);

  const deliveryFee = deliveryMode === 'delivery' ? 3.0 : 0;
  const finalTotal = totalPrice + deliveryFee;

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-primary px-6 pt-4 pb-6 rounded-b-[32px] shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-white text-2xl">Checkout</h1>
        </div>

        {/* 3-Way Toggle */}
        <div className="bg-white rounded-2xl p-1.5 flex gap-1.5 shadow-md">
          <button
            onClick={() => setDeliveryMode('delivery')}
            className={`flex-1 flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl transition-all ${
              deliveryMode === 'delivery'
                ? 'bg-primary text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Bike className="w-5 h-5" />
            <span className="text-xs">Delivery</span>
          </button>
          <button
            onClick={() => setDeliveryMode('pickup')}
            className={`flex-1 flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl transition-all ${
              deliveryMode === 'pickup'
                ? 'bg-primary text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="text-xs">Self-Pickup</span>
          </button>
          <button
            onClick={() => setDeliveryMode('dinein')}
            className={`flex-1 flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl transition-all ${
              deliveryMode === 'dinein'
                ? 'bg-primary text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Utensils className="w-5 h-5" />
            <span className="text-xs">Dine-in</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 pb-40">
        {/* Location Selection */}
        {deliveryMode === 'delivery' && (
          <div className="bg-white rounded-2xl shadow-md p-5 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-primary" />
              <h2 className="text-gray-800">Delivery Location</h2>
            </div>
            <select
              value={selectedMahallah}
              onChange={e => setSelectedMahallah(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              {mahallahOptions.map(mahallah => (
                <option key={mahallah} value={mahallah}>
                  {mahallah}
                </option>
              ))}
            </select>
          </div>
        )}

        {deliveryMode === 'pickup' && (
          <div className="bg-white rounded-2xl shadow-md p-5 mb-6">
            <div className="flex items-center gap-2 mb-2">
              <ShoppingBag className="w-5 h-5 text-primary" />
              <h2 className="text-gray-800">Pickup Location</h2>
            </div>
            <p className="text-sm text-gray-600">Campus Cafe - Main Building</p>
            <p className="text-xs text-gray-500 mt-1">Ready in 15-20 minutes</p>
          </div>
        )}

        {deliveryMode === 'dinein' && (
          <div className="bg-white rounded-2xl shadow-md p-5 mb-6">
            <div className="flex items-center gap-2 mb-2">
              <Utensils className="w-5 h-5 text-primary" />
              <h2 className="text-gray-800">Table Number</h2>
            </div>
            <input
              type="text"
              placeholder="Enter your table number"
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 mt-2"
            />
          </div>
        )}

        {/* Cart Items */}
        <div className="bg-white rounded-2xl shadow-md p-5 mb-6">
          <h2 className="text-gray-800 mb-4">Order Items</h2>
          <div className="space-y-4">
            {cartItems.map(item => (
              <div key={item.id} className="flex gap-3">
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-gray-900 text-sm">{item.name}</h3>
                    <p className="text-sm text-primary">RM {item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors active:scale-95"
                    >
                      <Minus className="w-4 h-4 text-gray-600" />
                    </button>
                    <span className="text-sm w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center text-white hover:bg-primary/90 transition-colors active:scale-95"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Summary */}
        <div className="bg-white rounded-2xl shadow-md p-5">
          <h2 className="text-gray-800 mb-4">Payment Summary</h2>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-gray-900">RM {totalPrice.toFixed(2)}</span>
            </div>
            {deliveryMode === 'delivery' && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Delivery Fee</span>
                <span className="text-gray-900">RM {deliveryFee.toFixed(2)}</span>
              </div>
            )}
            <div className="border-t border-gray-200 pt-3 flex justify-between">
              <span className="text-gray-900">Total</span>
              <span className="text-primary text-xl">
                RM {finalTotal.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-20 left-0 right-0 px-6 py-4 bg-white border-t border-gray-200 max-w-[430px] mx-auto">
        <button
          onClick={onPlaceOrder}
          className="w-full bg-primary text-white py-4 rounded-2xl shadow-lg hover:bg-primary/90 transition-all active:scale-98"
        >
          Place Order • RM {finalTotal.toFixed(2)}
        </button>
      </div>
    </div>
  );
}
