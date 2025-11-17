import React, { useState } from "react";
import {
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Tag,
  Truck,
  Shield,
  Heart,
  Package,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";


const PaneerCart = () => {
  const { cart, removeFromCart, updateQuantity } = useCart(); // ✅ Use global cart
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);

  // ✅ Compute totals dynamically
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const savings = cart.reduce(
    (sum, item) => sum + (item.originalPrice - item.price) * item.quantity,
    0
  );
  const discount = appliedPromo ? subtotal * appliedPromo.discount : 0;
  const shipping = subtotal > 500 ? 0 : 49;
  const total = subtotal - discount + shipping;

  const applyPromoCode = () => {
    if (promoCode.toUpperCase() === "PANEER20") {
      setAppliedPromo({
        code: "PANEER20",
        discount: 0.2,
        name: "20% Off on Paneer",
      });
    }
    setPromoCode("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dae3e5] to-[#bbd1ea]">
      <div className="relative max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-10 mt-20">
          <div className="flex items-center justify-center gap-3 mb-3">
            <ShoppingBag className="w-8 h-8 text-[#507dbc]" />
            <h1 className="text-3xl md:text-5xl font-bold text-[#04080f]">
              Shopping Cart
            </h1>
          </div>
          <p className="text-[#507dbc] text-lg font-medium mb-2">
            Review your fresh masala selection
          </p>
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-6 py-2 rounded-full border-2 border-[#bbd1ea] shadow-md">
            <Package size={18} className="text-[#507dbc]" />
            <span className="font-semibold text-[#04080f]">
              {cart.length} items in your cart
            </span>
          </div>
        </div>

        {cart.length === 0 ? (
          /* Empty Cart */
          <div className="text-center py-20 bg-white/60 backdrop-blur-sm rounded-3xl border-2 border-[#bbd1ea] shadow-xl">
            <ShoppingBag className="w-24 h-24 text-[#a1c6ea] mx-auto mb-6 opacity-60" />
            <h3 className="text-3xl font-bold text-[#04080f] mb-4">
              Your cart is empty
            </h3>
            <p className="text-[#507dbc] text-lg mb-8">
              Add some fresh paneer to get started!
            </p>
            <Link
              to="/shop"
              className="inline-block px-8 py-4 bg-gradient-to-r from-[#507dbc] to-[#a1c6ea] text-white font-bold rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item, index) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-5 border-2 border-[#bbd1ea] shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex gap-5">
                    {/* Image */}
                    <div className="relative flex-shrink-0">
                      <div className="w-24 h-24 md:w-28 md:h-28 rounded-xl overflow-hidden border-2 border-[#bbd1ea] shadow-md bg-gradient-to-br from-[#dae3e5] to-[#bbd1ea] p-2">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>
                      {!item.inStock && (
                        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-red-400 to-red-500 text-white text-xs px-3 py-1 rounded-full shadow-lg font-bold">
                          Out of Stock
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-bold text-xl text-[#04080f] mb-1">
                            {item.name}
                          </h3>
                          <div className="flex items-center gap-2">
                            <span className="text-xs bg-[#bbd1ea]/30 text-[#507dbc] px-3 py-1 rounded-full font-semibold">
                              {item.category}
                            </span>
                            <span className="text-sm text-gray-600">
                              • {item.weight}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-gray-400 hover:text-white hover:bg-red-500 rounded-lg transition-all duration-300 border-2 border-transparent hover:border-red-500 shadow-sm hover:shadow-lg"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between">
                        {/* Price */}
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl font-bold text-[#507dbc]">
                              ₹{item.price}
                            </span>
                            {item.originalPrice > item.price && (
                              <span className="text-gray-400 line-through text-sm">
                                ₹{item.originalPrice}
                              </span>
                            )}
                          </div>
                          {item.originalPrice > item.price && (
                            <span className="inline-block mt-1 bg-gradient-to-r from-[#507dbc] to-[#a1c6ea] text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                              {Math.round(
                                (1 - item.price / item.originalPrice) * 100
                              )}
                              % OFF
                            </span>
                          )}
                        </div>

                        {/* Quantity */}
                        <div className="flex items-center gap-2 bg-white border-2 border-[#507dbc] rounded-xl overflow-hidden shadow-md">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            disabled={!item.inStock}
                            className="p-3 hover:bg-[#bbd1ea] transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-[#507dbc] font-bold"
                          >
                            <Minus className="w-5 h-5" />
                          </button>
                          <span className="w-12 text-center font-bold text-lg text-[#04080f]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            disabled={!item.inStock}
                            className="p-3 hover:bg-[#bbd1ea] transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-[#507dbc] font-bold"
                          >
                            <Plus className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Promo */}
              <div className="bg-white rounded-2xl p-6 border-2 border-[#bbd1ea] shadow-xl">
                <div className="flex items-center gap-2 mb-4">
                  <Tag className="w-5 h-5 text-[#507dbc]" />
                  <h3 className="font-bold text-lg text-[#04080f]">Promo Code</h3>
                </div>

                {appliedPromo ? (
                  <div className="flex items-center justify-between bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-300 rounded-xl p-4 shadow-md">
                    <div>
                      <div className="font-bold text-green-700 text-lg">
                        {appliedPromo.name}
                      </div>
                      <div className="text-sm text-green-600 font-medium">
                        Code: {appliedPromo.code}
                      </div>
                    </div>
                    <div className="text-green-700 font-bold text-xl">
                      -₹{Math.round(discount)}
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Enter code"
                      className="flex-1 border-2 border-[#507dbc] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#a1c6ea] text-[#04080f] font-medium shadow-sm"
                    />
                    <button
                      onClick={applyPromoCode}
                      className="px-5 py-3 bg-gradient-to-r from-[#507dbc] to-[#a1c6ea] text-white font-bold rounded-xl transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg"
                    >
                      Apply
                    </button>
                  </div>
                )}
              </div>

              {/* Order Summary */}
              <div className="bg-white rounded-2xl p-6 border-2 border-[#bbd1ea] shadow-xl">
                <h3 className="font-bold mb-5 text-xl text-[#04080f] border-b-2 border-[#bbd1ea] pb-3">
                  Order Summary
                </h3>

                <div className="space-y-3 text-base">
                  <div className="flex justify-between items-center">
                    <span className="text-[#507dbc] font-medium">
                      Subtotal ({cart.length} items)
                    </span>
                    <span className="font-bold text-[#04080f]">₹{subtotal}</span>
                  </div>

                  {savings > 0 && (
                    <div className="flex justify-between items-center text-green-600">
                      <span className="font-medium">You saved</span>
                      <span className="font-bold">-₹{savings}</span>
                    </div>
                  )}

                  {discount > 0 && (
                    <div className="flex justify-between items-center text-green-600">
                      <span className="font-medium">Promo discount</span>
                      <span className="font-bold">-₹{Math.round(discount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center">
                    <span className="text-[#507dbc] font-medium">Shipping</span>
                    <span className="font-bold text-[#04080f]">
                      {shipping === 0 ? (
                        <span className="text-green-600">FREE</span>
                      ) : (
                        `₹${shipping}`
                      )}
                    </span>
                  </div>

                  <div className="border-t-2 border-[#bbd1ea] pt-4 mt-4">
                    <div className="flex justify-between text-2xl font-bold">
                      <span className="text-[#04080f]">Total</span>
                      <span className="text-[#507dbc]">₹{total}</span>
                    </div>
                  </div>
                </div>

                <Link
                  to="/checkout"
                  className="w-full mt-6 py-4 bg-gradient-to-r from-[#507dbc] to-[#a1c6ea] text-white font-bold text-lg rounded-xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center justify-center gap-2"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaneerCart;
