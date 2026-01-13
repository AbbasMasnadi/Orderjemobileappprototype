import { ArrowLeft, Plus, ShoppingCart } from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Nasi Lemak',
    description: 'Traditional Malaysian rice dish with sambal, egg & anchovies',
    price: 8.5,
    image: 'https://images.unsplash.com/photo-1677921755291-c39158477b8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXNpJTIwbGVtYWt8ZW58MXx8fHwxNzY4MTg0NDc0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Main Course',
  },
  {
    id: '2',
    name: 'Chicken Rice',
    description: 'Tender chicken with fragrant rice and special sauce',
    price: 9.0,
    image: 'https://images.unsplash.com/photo-1569058242252-623df46b5025?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwcmljZXxlbnwxfHx8fDE3NjgyODM4OTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Main Course',
  },
  {
    id: '3',
    name: 'Roti Canai',
    description: 'Crispy flatbread served with curry dipping sauce',
    price: 3.5,
    image: 'https://images.unsplash.com/photo-1588988949118-c86ba9c9c225?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbGF0YnJlYWQlMjBpbmRpYW58ZW58MXx8fHwxNzY4Mjg3MzI2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Appetizers',
  },
  {
    id: '4',
    name: 'Club Sandwich',
    description: 'Triple-decker sandwich with chicken, bacon & veggies',
    price: 12.0,
    image: 'https://images.unsplash.com/photo-1738682585466-c287db5404de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW5kd2ljaCUyMG1lYWx8ZW58MXx8fHwxNzY4MTcyNDExfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Main Course',
  },
  {
    id: '5',
    name: 'Iced Coffee',
    description: 'Refreshing cold brew with ice',
    price: 5.5,
    image: 'https://images.unsplash.com/photo-1684439670717-b1147a7e7534?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2VkJTIwY29mZmVlJTIwZHJpbmt8ZW58MXx8fHwxNzY4MjQ1MTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Beverages',
  },
  {
    id: '6',
    name: 'Fresh Orange Juice',
    description: 'Freshly squeezed orange juice',
    price: 6.0,
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGp1aWNlfGVufDF8fHx8MTc2ODIwNzE1MXww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Beverages',
  },
];

interface VendorMenuProps {
  vendorName: string;
  onAddToCart: (item: { id: string; name: string; price: number; image: string }) => void;
  cartItemCount: number;
  onViewCart: () => void;
  onBack: () => void;
}

export function VendorMenu({
  vendorName,
  onAddToCart,
  cartItemCount,
  onViewCart,
  onBack,
}: VendorMenuProps) {
  return (
    <div className="flex flex-col h-full bg-gray-50 relative">
      {/* Header */}
      <div className="bg-primary px-6 pt-4 pb-6 rounded-b-[32px] shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div>
            <h1 className="text-white text-2xl">{vendorName}</h1>
            <p className="text-white/90 text-sm">Open • 15-20 min</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto px-6 py-6 pb-28">
        <div className="space-y-6">
          {/* Group by Category */}
          {['Main Course', 'Appetizers', 'Beverages'].map(category => {
            const items = menuItems.filter(item => item.category === category);
            if (items.length === 0) return null;

            return (
              <div key={category}>
                <h2 className="text-gray-800 mb-3">{category}</h2>
                <div className="space-y-3">
                  {items.map(item => (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl shadow-md overflow-hidden transition-all hover:shadow-lg"
                    >
                      <div className="flex gap-4 p-4">
                        {/* Item Image */}
                        <div className="w-28 h-28 rounded-xl overflow-hidden flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Item Info */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="text-gray-900 mb-1">{item.name}</h3>
                            <p className="text-sm text-gray-500 line-clamp-2">
                              {item.description}
                            </p>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-primary">
                              RM {item.price.toFixed(2)}
                            </span>
                            <button
                              onClick={() =>
                                onAddToCart({
                                  id: item.id,
                                  name: item.name,
                                  price: item.price,
                                  image: item.image,
                                })
                              }
                              className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white hover:bg-primary/90 transition-colors shadow-md active:scale-95"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Cart Button */}
      {cartItemCount > 0 && (
        <button
          onClick={onViewCart}
          className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-primary text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-3 hover:bg-primary/90 transition-all active:scale-95 z-10"
        >
          <div className="relative">
            <ShoppingCart className="w-6 h-6" />
            <div className="absolute -top-2 -right-2 bg-white text-primary text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {cartItemCount}
            </div>
          </div>
          <span className="text-lg">View Cart</span>
        </button>
      )}
    </div>
  );
}
