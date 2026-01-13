import { useState, useEffect } from 'react';
import { CheckCircle2, Clock, ChefHat, Bike, MapPin } from 'lucide-react';

type OrderStatus = 'received' | 'preparing' | 'near' | 'completed';

interface OrderTrackingProps {
  onBackToHome: () => void;
}

export function OrderTracking({ onBackToHome }: OrderTrackingProps) {
  const [currentStatus, setCurrentStatus] = useState<OrderStatus>('received');

  // Simulate order progress
  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStatus('preparing'), 2000);
    const timer2 = setTimeout(() => setCurrentStatus('near'), 5000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const steps = [
    {
      id: 'received',
      title: 'Order Received',
      description: 'Your order has been confirmed',
      icon: CheckCircle2,
      time: '2:15 PM',
    },
    {
      id: 'preparing',
      title: 'Vendor Preparing',
      description: 'Your food is being prepared',
      icon: ChefHat,
      time: currentStatus === 'received' ? 'Pending' : '2:18 PM',
    },
    {
      id: 'near',
      title: 'Rider is Near',
      description: 'Your order will arrive in 5 minutes',
      icon: Bike,
      time: currentStatus === 'near' || currentStatus === 'completed' ? '2:25 PM' : 'Pending',
    },
  ];

  const getStepStatus = (stepId: string) => {
    const statusOrder: OrderStatus[] = ['received', 'preparing', 'near', 'completed'];
    const currentIndex = statusOrder.indexOf(currentStatus);
    const stepIndex = statusOrder.indexOf(stepId as OrderStatus);
    
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'current';
    return 'pending';
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-primary px-6 pt-4 pb-8 rounded-b-[32px] shadow-lg">
        <h1 className="text-white text-3xl mb-1">Order Tracking</h1>
        <p className="text-white/90 text-sm">Track your order in real-time</p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-8">
        {/* Order Info Card */}
        <div className="bg-white rounded-2xl shadow-md p-5 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-gray-800">Order #12345</h2>
              <p className="text-sm text-gray-500">Campus Cafe</p>
            </div>
            <div className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm">
              In Progress
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4 text-primary" />
            <span>Mahallah Uthman</span>
          </div>
        </div>

        {/* Vertical Timeline */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="relative">
            {steps.map((step, index) => {
              const status = getStepStatus(step.id);
              const Icon = step.icon;
              const isLast = index === steps.length - 1;

              return (
                <div key={step.id} className="relative flex gap-4 pb-8 last:pb-0">
                  {/* Timeline Line */}
                  {!isLast && (
                    <div
                      className={`absolute left-[22px] top-[52px] w-0.5 h-[calc(100%-24px)] transition-colors duration-500 ${
                        status === 'completed' ? 'bg-primary' : 'bg-gray-200'
                      }`}
                    ></div>
                  )}

                  {/* Icon Circle */}
                  <div className="relative flex-shrink-0">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                        status === 'completed'
                          ? 'bg-primary text-white shadow-lg shadow-primary/30'
                          : status === 'current'
                          ? 'bg-primary text-white shadow-lg shadow-primary/30 animate-pulse'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1.5">
                    <div className="flex items-start justify-between mb-1">
                      <h3
                        className={`transition-colors duration-500 ${
                          status === 'completed' || status === 'current'
                            ? 'text-gray-900'
                            : 'text-gray-400'
                        }`}
                      >
                        {step.title}
                      </h3>
                      <span
                        className={`text-sm transition-colors duration-500 ${
                          status === 'completed' || status === 'current'
                            ? 'text-gray-600'
                            : 'text-gray-400'
                        }`}
                      >
                        {step.time}
                      </span>
                    </div>
                    <p
                      className={`text-sm transition-colors duration-500 ${
                        status === 'completed' || status === 'current'
                          ? 'text-gray-600'
                          : 'text-gray-400'
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Delivery Info */}
        {currentStatus === 'near' && (
          <div className="bg-primary/10 border-2 border-primary rounded-2xl p-5 mt-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <Bike className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Rider is on the way!</h3>
                <p className="text-sm text-gray-600 mb-2">
                  Your order will arrive in approximately 5 minutes
                </p>
                <div className="bg-white rounded-xl p-3 flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-sm text-primary">AH</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-900">Ahmad Hassan</p>
                    <p className="text-xs text-gray-500">Delivery Rider</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Support */}
        <div className="bg-white rounded-2xl shadow-md p-5 mt-6">
          <h3 className="text-gray-800 mb-3">Need Help?</h3>
          <div className="space-y-2">
            <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-sm text-gray-700">
              Contact Vendor
            </button>
            <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-sm text-gray-700">
              Contact Rider
            </button>
          </div>
        </div>

        {/* Back to Home Button */}
        <button
          onClick={onBackToHome}
          className="w-full mt-6 bg-primary text-white py-4 rounded-2xl shadow-lg hover:bg-primary/90 transition-all active:scale-98"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
