import { useState } from 'react';
import { orders } from '../data/orders';
import { formatPrice, formatDate, getStepProgress } from '../utils/helpers';

const TrackOrder = () => {
  const [selectedOrder, setSelectedOrder] = useState(orders[0]);
  const steps = ['Placed', 'Processed', 'Shipped', 'Delivered'];
  const currentStep = getStepProgress(selectedOrder.status);

  return (
    <div className="min-h-screen bg-beige-light py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Track Order</h1>

        {/* Order Selector */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Select Order</label>
          <select
            value={selectedOrder.id}
            onChange={(e) => setSelectedOrder(orders.find(o => o.id === e.target.value))}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none"
          >
            {orders.map(order => (
              <option key={order.id} value={order.id}>
                {order.id} - {order.products[0].title}
              </option>
            ))}
          </select>
        </div>

        {/* Order Info */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-6">
          <div className="p-6 border-b">
            <div className="flex flex-wrap justify-between gap-4">
              <div>
                <p className="text-sm text-gray-500">Order ID</p>
                <p className="font-semibold text-gray-800">{selectedOrder.id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Ordered Date</p>
                <p className="font-medium text-gray-800">{formatDate(selectedOrder.date)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Estimated Delivery</p>
                <p className="font-medium text-gray-800">{formatDate(selectedOrder.deliveryDate)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Amount</p>
                <p className="font-bold text-purple-600">{formatPrice(selectedOrder.total)}</p>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="p-6">
            <h3 className="font-semibold text-gray-800 mb-4">Order Items</h3>
            <div className="flex gap-4">
              <img
                src={selectedOrder.products[0].image}
                alt={selectedOrder.products[0].title}
                className="w-20 h-20 object-cover rounded-lg"
              />
              <div>
                <h4 className="font-medium text-gray-800">{selectedOrder.products[0].title}</h4>
                <p className="text-gray-500 text-sm">Qty: {selectedOrder.products[0].quantity}</p>
                <p className="font-medium text-gray-800 mt-1">{formatPrice(selectedOrder.products[0].price)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="font-semibold text-gray-800 mb-8">Order Status: {selectedOrder.status}</h3>
          
          <div className="relative">
            {/* Progress Line */}
            <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200">
              <div 
                className="h-full bg-purple-500 transition-all duration-500"
                style={{ width: `${(currentStep / 3) * 100}%` }}
              />
            </div>

            {/* Steps */}
            <div className="relative flex justify-between">
              {steps.map((step, index) => (
                <div key={step} className="flex flex-col items-center">
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center z-10 transition-all ${
                      index <= currentStep 
                        ? 'bg-purple-500 text-white' 
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {index < currentStep ? (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <span className="text-sm font-medium">{index + 1}</span>
                    )}
                  </div>
                  <p className={`mt-2 text-sm font-medium ${index <= currentStep ? 'text-purple-600' : 'text-gray-500'}`}>
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Status Message */}
          <div className="mt-8 p-4 bg-purple-50 rounded-xl">
            <p className="text-purple-700">
              {selectedOrder.status === 'Placed' && 'Your order has been placed successfully. We will process it soon.'}
              {selectedOrder.status === 'Processed' && 'Your order is being processed and will be shipped soon.'}
              {selectedOrder.status === 'Shipped' && 'Your order is on its way! You can track it in real-time.'}
              {selectedOrder.status === 'Delivered' && 'Your order has been delivered successfully. Thank you for shopping with us!'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;
