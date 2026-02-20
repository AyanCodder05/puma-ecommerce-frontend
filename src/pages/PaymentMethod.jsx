import { useState } from 'react';

const PaymentMethod = () => {
  const [methods, setMethods] = useState([
    { id: 1, type: 'visa', name: 'Visa ending in 4242', number: '**** **** **** 4242', expiry: '12/25', isDefault: true },
    { id: 2, type: 'mastercard', name: 'Mastercard ending in 8888', number: '**** **** **** 8888', expiry: '06/26', isDefault: false },
    { id: 3, type: 'gpay', name: 'Google Pay', number: 'google.pay@email.com', isDefault: false },
    { id: 4, type: 'cod', name: 'Cash on Delivery', number: 'Pay when you receive', isDefault: false }
  ]);

  const [isAdding, setIsAdding] = useState(false);

  const setDefault = (id) => {
    setMethods(methods.map(m => ({
      ...m,
      isDefault: m.id === id
    })));
  };

  const removeMethod = (id) => {
    setMethods(methods.filter(m => m.id !== id));
  };

  return (
    <div className="min-h-screen bg-beige-light py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Payment Methods</h1>

        <div className="space-y-4">
          {methods.map(method => (
            <div key={method.id} className={`bg-white rounded-xl shadow-lg p-6 ${method.isDefault ? 'ring-2 ring-purple-500' : ''}`}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    {method.type === 'visa' && (
                      <span className="text-blue-600 font-bold text-lg">VISA</span>
                    )}
                    {method.type === 'mastercard' && (
                      <span className="text-red-600 font-bold text-lg">MC</span>
                    )}
                    {method.type === 'gpay' && (
                      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2L2 7l10 5 10-5-10-5z" fill="#4285F4"/>
                        <path d="M2 17l10 5 10-5" stroke="#4285F4" strokeWidth="2"/>
                        <path d="M2 12l10 5 10-5" stroke="#34A853" strokeWidth="2"/>
                      </svg>
                    )}
                    {method.type === 'cod' && (
                      <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    )}
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-800">{method.name}</h3>
                    <p className="text-gray-500 text-sm">{method.number}</p>
                    {method.expiry && (
                      <p className="text-gray-400 text-xs">Expires: {method.expiry}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {method.isDefault && (
                    <span className="bg-purple-100 text-purple-600 text-xs font-medium px-2 py-1 rounded-full">
                      Default
                    </span>
                  )}
                  {!method.isDefault && (
                    <button
                      onClick={() => setDefault(method.id)}
                      className="text-purple-500 text-sm hover:underline"
                    >
                      Set Default
                    </button>
                  )}
                  <button
                    onClick={() => removeMethod(method.id)}
                    className="text-red-500 hover:text-red-600 p-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="mt-6 w-full py-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-purple-500 hover:text-purple-500 transition-colors flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Add New Payment Method
        </button>
      </div>
    </div>
  );
};

export default PaymentMethod;
