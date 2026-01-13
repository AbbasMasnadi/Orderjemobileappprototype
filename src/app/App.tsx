import { useState } from 'react';
import { LoginScreen } from '@/app/components/LoginScreen';
import { HomeScreen } from '@/app/components/HomeScreen';
import { VendorMenu } from '@/app/components/VendorMenu';
import { SmartCheckout } from '@/app/components/SmartCheckout';
import { OrderTracking } from '@/app/components/OrderTracking';
import { Home, ShoppingCart, Package } from 'lucide-react';

export type Screen = 'home' | 'vendor' | 'checkout' | 'tracking';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedVendor, setSelectedVendor] = useState<string>('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity === 0) {
      setCartItems(prev => prev.filter(item => item.id !== id));
    } else {
      setCartItems(prev =>
        prev.map(item => (item.id === id ? { ...item, quantity } : item))
      );
    }
  };

  const getTotalItems = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const navigateToVendor = (vendorName: string) => {
    setSelectedVendor(vendorName);
    setCurrentScreen('vendor');
  };

  // Show login screen if not logged in
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        {/* Mobile Container */}
        <div className="w-full max-w-[430px] h-[932px] bg-white rounded-[3rem] shadow-2xl overflow-hidden relative">
          {/* Login Screen */}
          <div className="h-full overflow-y-auto">
            <LoginScreen onLogin={() => setIsLoggedIn(true)} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {/* Mobile Container */}
      <div className="w-full max-w-[430px] h-[932px] bg-white rounded-[3rem] shadow-2xl overflow-hidden relative">
        {/* Screen Content */}
        <div className="h-[calc(932px-80px)] overflow-y-auto">
          {currentScreen === 'home' && (
            <HomeScreen onVendorClick={navigateToVendor} />
          )}
          {currentScreen === 'vendor' && (
            <VendorMenu
              vendorName={selectedVendor}
              onAddToCart={addToCart}
              cartItemCount={getTotalItems()}
              onViewCart={() => setCurrentScreen('checkout')}
              onBack={() => setCurrentScreen('home')}
            />
          )}
          {currentScreen === 'checkout' && (
            <SmartCheckout
              cartItems={cartItems}
              onUpdateQuantity={updateQuantity}
              totalPrice={getTotalPrice()}
              onBack={() => setCurrentScreen('vendor')}
              onPlaceOrder={() => setCurrentScreen('tracking')}
            />
          )}
          {currentScreen === 'tracking' && (
            <OrderTracking onBackToHome={() => {
              setCurrentScreen('home');
              setCartItems([]);
            }} />
          )}
        </div>

        {/* Bottom Navigation */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-200 flex items-center justify-around px-8">
          <button
            onClick={() => setCurrentScreen('home')}
            className={`flex flex-col items-center gap-1 ${
              currentScreen === 'home' ? 'text-primary' : 'text-gray-400'
            }`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs">Home</span>
          </button>
          <button
            onClick={() => cartItems.length > 0 && setCurrentScreen('checkout')}
            className={`flex flex-col items-center gap-1 relative ${
              currentScreen === 'checkout' ? 'text-primary' : 'text-gray-400'
            }`}
          >
            <ShoppingCart className="w-6 h-6" />
            {getTotalItems() > 0 && (
              <div className="absolute -top-1 -right-2 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {getTotalItems()}
              </div>
            )}
            <span className="text-xs">Cart</span>
          </button>
          <button
            onClick={() => setCurrentScreen('tracking')}
            className={`flex flex-col items-center gap-1 ${
              currentScreen === 'tracking' ? 'text-primary' : 'text-gray-400'
            }`}
          >
            <Package className="w-6 h-6" />
            <span className="text-xs">Orders</span>
          </button>
        </div>
      </div>
    </div>
  );
}