import { Search, Coffee, ShoppingBag, BookOpen, Clock } from 'lucide-react';

interface Vendor {
  id: string;
  name: string;
  category: string;
  image: string;
  isOpen: boolean;
  distance: string;
  rating: number;
}

const vendors: Vendor[] = [
  {
    id: '1',
    name: 'Mahallah Ali Cafe',
    category: 'Cafe',
    image: 'https://images.unsplash.com/photo-1696941586048-ba9945602269?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWZlJTIwcmVzdGF1cmFudHxlbnwxfHx8fDE3NjgxOTM4NzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isOpen: true,
    distance: '0.2 km',
    rating: 4.8,
  },
  {
    id: '2',
    name: 'ZC Mart',
    category: 'Mart',
    image: 'https://images.unsplash.com/photo-1641440616173-7241e6fe6be9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb252ZW5pZW5jZSUyMHN0b3JlfGVufDF8fHx8MTc2ODIxMDQ2MHww&ixlib=rb-4.1.0&q=80&w=1080',
    isOpen: true,
    distance: '0.5 km',
    rating: 4.6,
  },
];

interface HomeScreenProps {
  onVendorClick: (vendorName: string) => void;
}

export function HomeScreen({ onVendorClick }: HomeScreenProps) {
  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-primary px-6 pt-4 pb-8 rounded-b-[32px] shadow-lg">
        <div className="mb-6">
          <h1 className="text-white text-3xl mb-1">Order JE!</h1>
          <p className="text-white/90 text-sm">Campus food & mart ordering</p>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search vendors or items..."
            className="w-full pl-12 pr-4 py-3.5 bg-white rounded-2xl shadow-md focus:outline-none focus:ring-2 focus:ring-white/50"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 py-6 -mt-4">
        <div className="bg-white rounded-2xl shadow-md p-4 flex gap-3">
          <button className="flex-1 flex flex-col items-center gap-2 py-3 px-2 bg-primary/10 rounded-xl transition-all hover:bg-primary/20">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-sm">
              <Coffee className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs text-gray-700">Cafes</span>
          </button>
          <button className="flex-1 flex flex-col items-center gap-2 py-3 px-2 rounded-xl transition-all hover:bg-gray-100">
            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-gray-600" />
            </div>
            <span className="text-xs text-gray-700">Marts</span>
          </button>
          <button className="flex-1 flex flex-col items-center gap-2 py-3 px-2 rounded-xl transition-all hover:bg-gray-100">
            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-gray-600" />
            </div>
            <span className="text-xs text-gray-700">Stationery</span>
          </button>
        </div>
      </div>

      {/* Featured Vendors */}
      <div className="px-6 flex-1 pb-6">
        <h2 className="text-gray-800 mb-4">Featured Vendors</h2>
        <div className="space-y-4">
          {vendors.map(vendor => (
            <button
              key={vendor.id}
              onClick={() => onVendorClick(vendor.name)}
              className="w-full bg-white rounded-2xl shadow-md overflow-hidden transition-all hover:shadow-lg active:scale-[0.98]"
            >
              <div className="flex gap-4 p-4">
                {/* Vendor Image */}
                <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={vendor.image}
                    alt={vendor.name}
                    className="w-full h-full object-cover"
                  />
                  {/* Live Badge */}
                  {vendor.isOpen ? (
                    <div className="absolute top-2 right-2 bg-primary text-white text-xs px-2 py-1 rounded-full shadow-md flex items-center gap-1">
                      <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                      OPEN
                    </div>
                  ) : (
                    <div className="absolute top-2 right-2 bg-gray-500 text-white text-xs px-2 py-1 rounded-full shadow-md flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      CLOSED
                    </div>
                  )}
                </div>

                {/* Vendor Info */}
                <div className="flex-1 flex flex-col justify-between text-left">
                  <div>
                    <h3 className="text-gray-900 mb-1">{vendor.name}</h3>
                    <p className="text-sm text-gray-500">{vendor.category}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★</span>
                      <span className="text-sm text-gray-700">{vendor.rating}</span>
                    </div>
                    <span className="text-sm text-gray-500">{vendor.distance}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
