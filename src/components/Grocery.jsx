import React from "react";

const Grocery = () => { 
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Swiggy Instamart</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get groceries, fruits, vegetables, and more delivered to your doorstep in minutes!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="text-5xl mb-4">🥗</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Fresh Vegetables</h3>
            <p className="text-gray-600 text-sm">Farm-fresh vegetables delivered daily</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="text-5xl mb-4">🍎</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Fresh Fruits</h3>
            <p className="text-gray-600 text-sm">Handpicked fruits from the best farms</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="text-5xl mb-4">🥛</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Dairy Products</h3>
            <p className="text-gray-600 text-sm">Fresh milk, cheese, and dairy items</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="text-5xl mb-4">🍞</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Bakery Items</h3>
            <p className="text-gray-600 text-sm">Fresh bread, cakes, and pastries</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="text-5xl mb-4">🥫</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Packaged Foods</h3>
            <p className="text-gray-600 text-sm">Snacks, cereals, and pantry staples</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="text-5xl mb-4">🧴</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Personal Care</h3>
            <p className="text-gray-600 text-sm">Toiletries and personal hygiene products</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-swiggy-orange to-orange-500 rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Special Offer!</h2>
          <p className="text-xl mb-6">Get 30% off on your first grocery order</p>
          <button className="bg-white text-swiggy-orange font-bold px-8 py-3 rounded-lg hover:shadow-xl transition-shadow">
            Shop Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Grocery;
