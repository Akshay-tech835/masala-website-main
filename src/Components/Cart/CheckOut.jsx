import React, { useState } from "react";
import tur from "/tur.jpg";
import pan from "/pan.jpg";
import raj from "/raj.jpg";
import sam from "/sam.jpg";

import {
  ShoppingCart,
  MapPin,
  CreditCard,
  Truck,
  Clock,
  Plus,
  Minus,
  Trash2,
  Shield,
  Tag,
  Gift,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Edit3,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext"; // ✅ Using context

const CheckOut = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [deliveryOption, setDeliveryOption] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [promoCode, setPromoCode] = useState("");
  const [isPromoApplied, setIsPromoApplied] = useState(false);
  const [isEditingAddress, setIsEditingAddress] = useState(false);
const [address, setAddress] = useState("123 Green Valley St, Fresh City, FC 12345");
const [saveMessage, setSaveMessage] = useState("");




  const { cart, updateQuantity, removeFromCart } = useCart();
const cartItems = cart;


  const deliveryOptions = [
    {
      id: "express",
      name: "Express Delivery",
      time: "1-2 hours",
      price: 49,
      icon: "⚡",
    },
    {
      id: "standard",
      name: "Standard Delivery",
      time: "Same day",
      price: 29,
      icon: "🚚",
    },
    {
      id: "scheduled",
      name: "Scheduled Delivery",
      time: "Choose time slot",
      price: 19,
      icon: "📅",
    },
    {
      id: "pickup",
      name: "Store Pickup",
      time: "30 minutes",
      price: 0,
      icon: "🏪",
    },
  ];

  const steps = [
    { id: 1, name: "Cart Review", icon: ShoppingCart },
    { id: 2, name: "Delivery", icon: Truck },
    { id: 3, name: "Payment", icon: CreditCard },
    { id: 4, name: "Confirmation", icon: CheckCircle },
  ];

  

 

  const applyPromoCode = () => {
  if (promoCode.trim().toUpperCase() === "EVERRUCHI") {
    setIsPromoApplied(true);
    setSaveMessage("✅ Promo code applied successfully! You got 10% off.");
    setTimeout(() => setSaveMessage(""), 3000);
  } else {
    setSaveMessage("❌ Invalid promo code. Please try again.");
    setTimeout(() => setSaveMessage(""), 3000);
  }
};

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee =
    deliveryOptions.find((option) => option.id === deliveryOption)?.price || 0;
  const discount = isPromoApplied ? subtotal * 0.1 : 0;
  const tax = (subtotal - discount) * 0.08;
  const total = subtotal - discount + tax + deliveryFee;

  const renderStepIndicator = () => (
    <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-xl border-2 border-[#E6D7B3] mb-8 mt-20">
  <div className="flex items-center justify-between">
    {steps.map((step, index) => {
      const Icon = step.icon;
      return (
        <div key={step.id} className="flex items-center">
          <div
            className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all shadow-lg ${
              currentStep >= step.id
                ? "bg-gradient-to-r from-[#9F581C] to-[#DDCCA1] border-transparent text-white scale-110"
                : "border-[#E6D7B3] bg-white text-[#9F581C]"
            }`}
          >
            <Icon size={20} />
          </div>
          <span
            className={`ml-3 font-bold hidden md:block ${
              currentStep >= step.id ? "text-[#4B2E05]" : "text-[#9F581C]"
            }`}
          >
            {step.name}
          </span>
          {index < steps.length - 1 && (
            <div
              className={`w-12 md:w-20 h-1 mx-2 md:mx-4 rounded-full transition-all ${
                currentStep > step.id
                  ? "bg-gradient-to-r from-[#9F581C] to-[#DDCCA1]"
                  : "bg-[#F6ECD3]"
              }`}
            />
          )}
        </div>
      );
    })}
  </div>
</div>

  );

  const renderCartReview = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-[#E6D7B3]">
  <h2 className="text-2xl font-bold mb-6 text-[#4B2E05]">
    Your Fresh EverRuchi Selection
  </h2>

  <div className="space-y-4">
    {cartItems.map((item) => (
      <div
        key={item.id}
        className="bg-gradient-to-br from-white to-[#F6ECD3]/40 rounded-2xl p-5 border-2 border-[#E6D7B3] shadow-lg hover:shadow-xl transition-all duration-300"
      >
        <div className="flex gap-5">

          {/* Image */}
          <div className="relative flex-shrink-0">
            <div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-[#E6D7B3] shadow-md bg-gradient-to-br from-[#DDCCA1] to-[#9F581C]/40 p-2">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {!item.inStock && (
              <div className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs px-3 py-1 rounded-full shadow-lg font-bold">
                Out of Stock
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start mb-3">

              {/* Title & category */}
              <div>
                <h3 className="font-bold text-lg text-[#4B2E05]">{item.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-[#DDCCA1]/40 text-[#9F581C] px-3 py-1 rounded-full font-semibold">
                    {item.category}
                  </span>
                  <span className="text-sm text-gray-600">• {item.weight}</span>
                </div>
              </div>

              {/* Delete Button */}
             <button
  onClick={() => removeFromCart(item.id)}
  className="p-2 text-[#9F581C] border-2 border-[#E6D7B3] rounded-lg transition-all duration-300 hover:text-white hover:bg-red-600 hover:border-red-600"
>
  <Trash2 className="w-5 h-5 text-[#9F581C] transition-colors group-hover:text-white" />
</button>

            </div>

            {/* Price + Qty */}
            <div className="flex items-center justify-between">

              {/* Price */}
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-[#9F581C]">
                    ₹{item.price}
                  </span>

                  {item.originalPrice > item.price && (
                    <>
                      <span className="text-gray-400 line-through text-sm">
                        ₹{item.originalPrice}
                      </span>
                      <span className="bg-gradient-to-r from-[#9F581C] to-[#DDCCA1] text-white px-3 py-1 rounded-full text-xs font-bold shadow">
                        {Math.round(
                          (1 - item.price / item.originalPrice) * 100
                        )}
                        % OFF
                      </span>
                    </>
                  )}
                </div>
              </div>
{/* Quantity Control */}
<div className="flex items-center gap-2 bg-white border-2 border-[#9F581C] rounded-xl overflow-hidden shadow-md">
  <button
    onClick={() => updateQuantity(item.id, -1)}
    className="p-3 hover:bg-[#F6ECD3] transition-colors text-[#9F581C] font-bold"
  >
    <Minus className="w-4 h-4" />
  </button>

  <span className="w-12 text-center font-bold text-[#4B2E05]">
    {item.quantity}
  </span>

  <button
    onClick={() => updateQuantity(item.id, +1)}
    className="p-3 hover:bg-[#F6ECD3] transition-colors text-[#9F581C] font-bold"
  >
    <Plus className="w-4 h-4" />
  </button>
</div>



            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>

    </div>
  );

  const renderDeliveryOptions = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-[#E6D7B3]">
  <h2 className="text-2xl font-bold mb-6 text-[#4B2E05]">Delivery Address</h2>

  {/* If NOT editing, show the address summary */}
  {!isEditingAddress ? (
    <div className="flex items-start gap-4 p-5 border-2 border-[#E6D7B3] rounded-xl bg-gradient-to-br from-[#F6ECD3]/40 to-white">
      <div className="p-3 bg-gradient-to-r from-[#9F581C] to-[#DDCCA1] rounded-lg shadow-md">
        <MapPin size={20} className="text-white" />
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-lg text-[#4B2E05]">Home Address</h3>
        <p className="text-[#9F581C]">{address}</p>
      </div>
      <button
        onClick={() => setIsEditingAddress(true)}
        className="flex items-center gap-2 px-4 py-2 border-2 border-[#E6D7B3] rounded-xl text-sm font-bold text-[#4B2E05] hover:bg-gradient-to-r hover:from-[#9F581C] hover:to-[#DDCCA1] hover:text-white transition-all shadow-md"
      >
        <Edit3 size={14} />
        Change
      </button>
    </div>
  ) : (
    // Editable form
    <div className="space-y-4 p-5 border-2 border-[#E6D7B3] rounded-xl bg-gradient-to-br from-[#F6ECD3]/40 to-white">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-3 bg-gradient-to-r from-[#9F581C] to-[#DDCCA1] rounded-lg shadow-md">
          <MapPin size={20} className="text-white" />
        </div>
        <h3 className="font-bold text-lg text-[#4B2E05]">Edit Address</h3>
      </div>

      <textarea
        rows={3}
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        className="w-full p-3 border-2 border-[#E6D7B3] rounded-xl text-[#4B2E05] font-medium focus:ring-2 focus:ring-[#DDCCA1] focus:border-transparent shadow-sm resize-none"
      />

      <div className="flex flex-col items-end gap-3">
  <div className="flex gap-3 justify-end">
    <button
      onClick={() => setIsEditingAddress(false)}
      className="px-5 py-2 border-2 border-[#9F581C] rounded-xl font-bold text-[#4B2E05] hover:bg-[#F6ECD3] transition-all"
    >
      Cancel
    </button>

    <button
      onClick={() => {
        setIsEditingAddress(false);
        setSaveMessage("✅ Delivery address updated successfully!");
        setTimeout(() => setSaveMessage(""), 3000);
      }}
      className="px-5 py-2 bg-gradient-to-r from-[#9F581C] to-[#DDCCA1] rounded-xl font-bold text-white hover:shadow-lg transition-all"
    >
      Save
    </button>
  </div>

  {/* ✅ Success message */}
  {saveMessage && (
    <p className="mt-2 text-[#4B2E05] font-semibold bg-[#F6ECD3] p-3 rounded-lg shadow-md border border-[#E6D7B3] transition-opacity duration-300">
      {saveMessage}
    </p>
  )}
</div>

    </div>
  )}
</div>



      <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-[#E6D7B3]">
  <h2 className="text-2xl font-bold mb-6 text-[#4B2E05]">
    Delivery Options
  </h2>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {deliveryOptions.map((option) => (
      <div
        key={option.id}
        className={`p-5 border-2 rounded-xl cursor-pointer transition-all duration-300 ease-in-out hover:shadow-xl hover:scale-[1.02] ${
          deliveryOption === option.id
            ? "border-[#9F581C] bg-gradient-to-br from-[#F6ECD3]/50 to-[#DDCCA1]/40 shadow-lg"
            : "border-[#E6D7B3] hover:border-[#DDCCA1] bg-gradient-to-br from-white to-[#F6ECD3]/20"
        }`}
        onClick={() => setDeliveryOption(option.id)}
      >
        <div className="flex items-center gap-3 mb-3">
          <span className="text-3xl">{option.icon}</span>
          <h3 className="font-bold text-lg text-[#4B2E05]">
            {option.name}
          </h3>
        </div>
        <p className="text-sm mb-2 text-[#9F581C] font-medium">
          {option.time}
        </p>
        <p className="font-bold text-xl text-[#4B2E05]">
          {option.price === 0 ? "🎉 Free" : `₹${option.price}`}
        </p>
      </div>
    ))}
  </div>
</div>


    </div>
  );

  const renderPayment = () => (
    <div className="space-y-6">
     <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-[#E6D7B3]">
  <h2 className="text-2xl font-bold mb-6 text-[#4B2E05]">
    Payment Method
  </h2>
  <div className="space-y-4">
    <div
      className={`p-5 border-2 rounded-xl cursor-pointer transition-all hover:shadow-lg ${
        paymentMethod === "card"
          ? "border-[#9F581C] bg-gradient-to-br from-[#F6ECD3]/40 to-[#DDCCA1]/30 shadow-lg"
          : "border-[#E6D7B3] hover:border-[#DDCCA1]"
      }`}
      onClick={() => setPaymentMethod("card")}
    >
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gradient-to-r from-[#9F581C] to-[#DDCCA1] rounded-lg shadow-md">
          <CreditCard size={20} className="text-white" />
        </div>
        <span className="font-bold text-lg text-[#4B2E05]">
          Credit/Debit Card
        </span>
      </div>
    </div>

    {paymentMethod === "card" && (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 p-4 bg-gradient-to-br from-[#F6ECD3]/20 to-white rounded-xl">
        <div>
          <label className="block text-sm font-bold mb-2 text-[#4B2E05]">
            Card Number
          </label>
          <input
            type="text"
            placeholder="1234 5678 9012 3456"
            className="w-full px-4 py-3 border-2 border-[#E6D7B3] rounded-xl focus:ring-2 focus:ring-[#DDCCA1] focus:border-transparent text-[#4B2E05] font-medium shadow-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-bold mb-2 text-[#4B2E05]">
            Cardholder Name
          </label>
          <input
            type="text"
            placeholder="John Doe"
            className="w-full px-4 py-3 border-2 border-[#E6D7B3] rounded-xl focus:ring-2 focus:ring-[#DDCCA1] focus:border-transparent text-[#4B2E05] font-medium shadow-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-bold mb-2 text-[#4B2E05]">
            Expiry Date
          </label>
          <input
            type="text"
            placeholder="MM/YY"
            className="w-full px-4 py-3 border-2 border-[#E6D7B3] rounded-xl focus:ring-2 focus:ring-[#DDCCA1] focus:border-transparent text-[#4B2E05] font-medium shadow-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-bold mb-2 text-[#4B2E05]">
            CVV
          </label>
          <input
            type="text"
            placeholder="123"
            className="w-full px-4 py-3 border-2 border-[#E6D7B3] rounded-xl focus:ring-2 focus:ring-[#DDCCA1] focus:border-transparent text-[#4B2E05] font-medium shadow-sm"
          />
        </div>
      </div>
    )}
  </div>

  <div className="mt-6 p-4 rounded-xl flex items-center gap-3 bg-gradient-to-r from-[#F6ECD3]/40 to-[#DDCCA1]/30 border-2 border-[#E6D7B3]">
    <div className="p-2 bg-gradient-to-r from-[#9F581C] to-[#DDCCA1] rounded-lg shadow-md">
      <Shield size={20} className="text-white" />
    </div>
    <span className="text-sm font-medium text-[#4B2E05]">
      Your payment information is encrypted and secure
    </span>
  </div>
</div>

    </div>
  );

  const renderOrderSummary = () => (
    <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-[#E6D7B3] sticky top-8">
  <h2 className="text-2xl font-bold mb-6 text-[#4B2E05]">Order Summary</h2>
{saveMessage && (
  <div className="mb-4 text-center text-[#4B2E05] font-semibold bg-[#F6ECD3] p-3 rounded-lg shadow-md border border-[#E6D7B3] transition-opacity duration-300">
    {saveMessage}
  </div>
)}
  <div className="space-y-3 mb-6">
    <div className="flex justify-between items-center">
      <span className="text-[#9F581C] font-medium">
        Subtotal ({cartItems.length} items)
      </span>
      <span className="font-bold text-[#4B2E05]">
        ₹{subtotal.toFixed(2)}
      </span>
    </div>
    <div className="flex justify-between items-center">
      <span className="text-[#9F581C] font-medium">Delivery Fee</span>
      <span className="font-bold text-[#4B2E05]">
        {deliveryFee === 0 ? (
          <span className="text-green-600">Free</span>
        ) : (
          `₹${deliveryFee.toFixed(2)}`
        )}
      </span>
    </div>
    {isPromoApplied && (
      <div className="flex justify-between items-center text-green-600">
        <span className="text-[#9F581C] font-medium">Discount (EVERRUCHI)</span>
        <span className="font-bold text-[#4B2E05]">-₹{discount.toFixed(2)}</span>
      </div>
    )}
    <div className="flex justify-between items-center">
      <span className="text-[#9F581C] font-medium">Tax</span>
      <span className="font-bold text-[#4B2E05]">₹{tax.toFixed(2)}</span>
    </div>
    <div className="border-t-2 border-[#E6D7B3] pt-4 mt-4">
      <div className="flex justify-between text-2xl font-bold">
        <span className="text-[#4B2E05]">Total</span>
        <span className="text-[#9F581C]">₹{total.toFixed(2)}</span>
      </div>
    </div>
  </div>

  {!isPromoApplied && (
    <div className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Promo code"
          value={promoCode}
          onChange={(e) => setPromoCode(e.target.value)}
          className="flex-1 px-4 py-3 border-2 border-[#E6D7B3] rounded-xl text-sm font-medium text-[#4B2E05] focus:ring-2 focus:ring-[#DDCCA1] focus:border-transparent shadow-sm"
        />
        <button
          onClick={applyPromoCode}
          className="px-5 py-3 border-2 border-[#9F581C] rounded-xl text-sm font-bold text-[#4B2E05] hover:bg-gradient-to-r hover:from-[#9F581C] hover:to-[#DDCCA1] hover:text-white transition-all shadow-md"
        >
          Apply
        </button>
      </div>
      <p className="text-xs mt-2 text-[#9F581C]/70 font-medium">
        💡 Try: EverRuchi for 10% off
      </p>
    </div>
  )}

  <div className="space-y-3">
    {currentStep > 1 && (
      <button
        onClick={() => setCurrentStep(currentStep - 1)}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 border-2 border-[#9F581C] rounded-xl font-bold text-[#4B2E05] hover:bg-gradient-to-r hover:from-[#9F581C] hover:to-[#DDCCA1] hover:text-white transition-all shadow-md"
      >
        <ArrowLeft size={20} />
        Back
      </button>
    )}

    <button
      onClick={() => {
        if (currentStep < 4) {
          setCurrentStep(currentStep + 1);
        }
      }}
      className="w-full px-6 py-4 rounded-xl text-white font-bold text-lg bg-gradient-to-r from-[#9F581C] to-[#DDCCA1] hover:shadow-2xl transition-all shadow-xl hover:scale-105"
    >
      {currentStep === 1
        ? "Continue to Delivery"
        : currentStep === 2
        ? "Continue to Payment"
        : currentStep === 3
        ? "Place Order"
        : "Order Placed"}
    </button>
  </div>

  <div className="mt-6 space-y-3">
    <div className="flex items-center gap-2 text-sm text-[#9F581C] bg-[#F6ECD3]/40 p-3 rounded-xl">
      <Truck size={16} />
      <span className="font-medium">Free delivery on orders over ₹500</span>
    </div>
    <div className="flex items-center gap-2 text-sm text-[#9F581C] bg-[#F6ECD3]/40 p-3 rounded-xl">
      <Gift size={16} />
      <span className="font-medium">Fresh guarantee on all EverRuchi</span>
    </div>
  </div>
</div>

  );

  const renderConfirmation = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-10 shadow-xl border-2 border-[#E6D7B3] text-center">
  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-[#9F581C] to-[#DDCCA1] rounded-full flex items-center justify-center shadow-lg">
    <CheckCircle size={48} className="text-white" />
  </div>
  <h2 className="text-3xl font-bold mb-3 text-[#4B2E05]">
    Order Confirmed!
  </h2>
  <p className="text-lg mb-8 text-[#9F581C] font-medium">
    Thank you for your order. Your fresh paneer is being prepared for delivery.
  </p>

  <div className="bg-gradient-to-r from-[#F9F3E4] to-[#F5E3BE] border-2 border-[#E6D7B3] rounded-2xl p-6 mb-8 shadow-lg">
    <p className="font-bold text-xl text-[#4B2E05] mb-2">
      Order #ORD-2024-{Math.floor(Math.random() * 1000)}
    </p>
    <p className="text-[#9F581C] font-medium">
      Estimated delivery: Today, 3:00 PM - 5:00 PM
    </p>
  </div>

 <Link
  to="/tracker"
  state={{ 
    items: cartItems,
    total: total.toFixed(2)
  }}
  className="inline-block px-8 py-4 rounded-2xl text-white font-bold text-lg bg-gradient-to-r from-[#9F581C] to-[#DDCCA1] hover:shadow-2xl transition-all shadow-xl hover:scale-105"
>
  Track Your Order
</Link>

</div>

    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return renderCartReview();
      case 2:
        return renderDeliveryOptions();
      case 3:
        return renderPayment();
      case 4:
        return renderConfirmation();
      default:
        return renderCartReview();
    }
  };

 return (
  <div className="min-h-screen bg-gradient-to-br from-[#F9F3E4] to-[#F5E3BE] pt-24">
    <div className="container mx-auto px-4 py-8">

      {/* ✅ Show step indicator only if cart has items */}
      {cartItems.length > 0 && renderStepIndicator()}

      {/* ✅ Empty cart view */}
      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24">
          
          <h2 className="text-3xl font-bold text-[#9F581C]">
            Your cart is empty
          </h2>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ✅ Main step content */}
          <div className="lg:col-span-2">{renderStepContent()}</div>

          {/* ✅ Order summary */}
          <div className="lg:col-span-1">{renderOrderSummary()}</div>
        </div>
      )}
    </div>
  </div>
);


};

export default CheckOut;
