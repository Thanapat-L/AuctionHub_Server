import React, { useState } from 'react';

// Mockup Data
const mockupProduct = {
  name: "Leica V-Lux 20",
  price: 32000,
  imageSrc: "https://via.placeholder.com/60x60?text=Camera", // Placeholder image
};

const Payment = () => {
  const [useDefaultAddress, setUseDefaultAddress] = useState(false);
  const [saveInfo, setSaveInfo] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('bank');

  const total = mockupProduct.price;

  const handleCouponApply = () => {
    alert('Coupon functionality is not implemented in this mockup.');
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    alert('Order Placed! (Mockup Submission)');
  };

  // Function to handle the back action (e.g., go to the previous page)
  const handleBack = () => {
    // In a real application, you'd use history.back() or router navigation
    alert('Navigating back to the previous step (e.g., Bidding/Cart).');
  };

  return (
    // Main Container and Header Section
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-gray-50 font-sans">
      
      {/* --- Back Button --- */}
      <button
        onClick={handleBack}
        className="flex items-center text-sm font-semibold text-gray-700 mb-6 hover:text-red-600 transition duration-150"
      >
        <span className="text-xl mr-2">&larr;</span>
        Back
      </button>
      
      {/* --- Breadcrumb --- */}
      <div className="text-sm text-gray-600 mb-6">
        <a href="#" className="hover:text-red-600">Account</a> /
        <a href="#" className="hover:text-red-600">My Account</a> /
        <a href="#" className="hover:text-red-600">Product</a> /
        <a href="#" className="hover:text-red-600">Bidding</a> /
        <span className="font-semibold text-gray-800">Checkout</span>
      </div>

      {/* --- Content Grid (Billing and Summary) --- */}
      <div className="grid lg:grid-cols-3 gap-10">
        
        {/* Billing Details Section (Left/Large Column) */}
        <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Billing Details</h2>
          
          {/* Default Address Checkbox */}
          <label className="flex items-center text-sm text-gray-700 mb-6 cursor-pointer">
            <div className="relative w-4 h-4 mr-2">
              <input
                type="checkbox"
                checked={useDefaultAddress}
                onChange={(e) => setUseDefaultAddress(e.target.checked)}
                className="appearance-none w-full h-full border border-red-500 rounded focus:outline-none focus:ring-1 focus:ring-red-500 checked:bg-red-500 checked:border-transparent transition duration-150"
              />
              {/* Custom Checkmark (using simple text) */}
              {useDefaultAddress && (
                <span className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-xs font-bold pointer-events-none">
                  &#10003;
                </span>
              )}
            </div>
            Use default address
          </label>

          {/* Form Fields */}
          <form className="space-y-4">
            <input type="text" placeholder="First Name*" className="w-full p-3 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500" required />
            <input type="text" placeholder="Company Name" className="w-full p-3 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500" />
            <input type="text" placeholder="Street Address*" className="w-full p-3 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500" required />
            <input type="text" placeholder="Apartment, floor, etc. (optional)" className="w-full p-3 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500" />
            <input type="text" placeholder="Town/City*" className="w-full p-3 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500" required />
            <input type="tel" placeholder="Phone Number*" className="w-full p-3 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500" required />
            <input type="email" placeholder="Email Address*" className="w-full p-3 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500" required />
            
            {/* Save Info Checkbox */}
            <label className="flex items-center text-sm text-gray-700 pt-2 cursor-pointer">
              <div className="relative w-4 h-4 mr-2">
                <input
                  type="checkbox"
                  checked={saveInfo}
                  onChange={(e) => setSaveInfo(e.target.checked)}
                  className="appearance-none w-full h-full border border-red-500 rounded focus:outline-none focus:ring-1 focus:ring-red-500 checked:bg-red-500 checked:border-transparent transition duration-150"
                />
                {/* Custom Checkmark (using simple text) */}
                {saveInfo && (
                  <span className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-xs font-bold pointer-events-none">
                    &#10003;
                  </span>
                )}
              </div>
              Save this information for faster check-out next time
            </label>
          </form>
        </div>

        {/* Order Summary / Payment Section (Right/Small Column) */}
        <div className="lg:col-span-1 bg-white p-6 md:p-8 rounded-lg shadow h-fit">

          {/* Product Item */}
          <div className="flex justify-between items-center pb-4 mb-4 border-b border-gray-200">
            <img 
              src={mockupProduct.imageSrc} 
              alt={mockupProduct.name} 
              className="w-16 h-16 object-cover rounded-md border border-gray-200 mr-4" 
            />
            <div className="flex-grow">
              <div className="font-semibold text-gray-900">{mockupProduct.name}</div>
            </div>
            <div className="font-semibold text-gray-900">{mockupProduct.price.toLocaleString()}</div>
          </div>

          {/* Price Summary */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal:</span>
              <span className="text-gray-900">{mockupProduct.price.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Shipping:</span>
              <span className="font-bold text-green-600">FREE</span>
            </div>
            <div className="flex justify-between pt-4 border-t border-gray-200 text-lg font-bold">
              <span>Total:</span>
              <span>{total.toLocaleString()}</span>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
            
            {/* Bank/Credit Card Option */}
            <label className="flex items-center text-sm text-gray-700 cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="bank"
                checked={paymentMethod === 'bank'}
                onChange={() => setPaymentMethod('bank')}
                className="form-radio h-4 w-4 text-red-600 border-gray-300 focus:ring-red-500"
              />
              <span className="ml-3">Bank</span>
              <div className="flex items-center ml-auto space-x-1 text-xs font-semibold text-gray-500">
                <span>VISA</span>
                <span>MC</span>
                <span>PAYPAL</span>
              </div>
            </label>

            {/* Cash on Delivery Option */}
            <label className="flex items-center text-sm text-gray-700 cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === 'cod'}
                onChange={() => setPaymentMethod('cod')}
                className="form-radio h-4 w-4 text-red-600 border-gray-300 focus:ring-red-500"
              />
              <span className="ml-3">Cash on delivery</span>
            </label>
          </div>

          {/* Coupon Input */}
          <div className="flex mt-6">
            <input 
              type="text" 
              placeholder="Coupon Code" 
              className="flex-grow p-3 border border-gray-300 rounded-l-md focus:ring-red-500 focus:border-red-500 text-sm" 
            />
            <button 
              type="button" 
              onClick={handleCouponApply} 
              className="px-4 py-3 bg-red-600 text-white font-semibold rounded-r-md hover:bg-red-700 transition duration-200 text-sm"
            >
              Apply Coupon
            </button>
          </div>

          {/* Place Order Button */}
          <button 
            onClick={handlePlaceOrder} 
            className="w-full py-3 mt-6 bg-red-600 text-white text-lg font-bold rounded-md hover:bg-red-700 transition duration-200 shadow-md"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Payment;