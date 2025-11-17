import React, { useState } from "react";
import { Heart, Eye, Plus, Minus, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext"; // ✅ Using context
import { useWishlist } from "../../context/WishlistContext";


const ProductCard = ({ product, onViewDetails, onWishlist, showRemove = false, showWishlistIcon = true }) => {

  const navigate = useNavigate();
  const { addToCart, removeFromCart, cart } = useCart();

const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  

  // ✅ Sync quantity from global cart
  const cartItem = cart.find((item) => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

 const handleWishlist = () => {
  if (isInWishlist(product.id)) {
    removeFromWishlist(product.id);
  } else {
    addToWishlist(product);
  }
};


  const handleAddToCart = () => {
    addToCart({ ...product, quantity: 1 });
  };

  const incrementQuantity = () => {
    addToCart({ ...product, quantity: quantity + 1 });
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      removeFromCart(product.id);
      addToCart({ ...product, quantity: quantity - 1 });
    } else {
      removeFromCart(product.id);
    }
  };

  const handleViewDetails = () => {
    onViewDetails?.(product.id);
    navigate(`/productdetails/${product.id}`);
  };

  return (
    <div className="relative bg-gradient-to-br rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-500 overflow-hidden group w-[280px] border border-[#EAD7B5]">
      {/* Product Image */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#F7E9D7] to-[#EAD7B5] p-4 h-40">
        <img
          src={product?.image || "https://via.placeholder.com/400x300"}
          alt={product?.name || "Product"}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
        />

      {/* Wishlist Button (only show if enabled) */}
{showWishlistIcon && (
  <button
    onClick={handleWishlist}
    className={`absolute top-2 right-2 p-1.5 rounded-full text-sm transition-all duration-300 ${
      isInWishlist(product.id)
        ? "bg-red-500 text-white shadow-md"
        : "bg-white/80 text-gray-600 hover:bg-red-50 hover:text-red-500"
    }`}
  >
    <Heart
      size={14}
      className={isInWishlist(product.id) ? "fill-current" : ""}
    />
  </button>
)}


      </div>

      {/* Product Details */}
      <div className="p-2">
        <h3 className="text-lg font-bold text-[#3B1F0A] truncate">
          {product?.name || "Product Name"}
        </h3>

        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-gray-500">{product?.category || "Category"}</span>
          <div className="flex items-center space-x-1">
            <Star size={12} className="fill-yellow-500 text-yellow-500" />
            <span className="text-xs font-medium">{product?.rating || "4.5"}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-[#9F581C]">
            ₹{product?.price || "0"}
          </span>
          <span className="text-xs text-gray-600">{product?.weight || "250g"}</span>
        </div>

        {/* Buttons */}
        <div className="flex space-x-2 mt-3">
          {quantity > 0 ? (
            <div className="flex flex-1 items-center justify-between border border-[#9F581C] rounded-lg overflow-hidden">
              <button
                onClick={decrementQuantity}
                className="flex-1 py-2 px-3 text-[#9F581C] hover:bg-[#EAD7B5] transition-colors duration-200"
              >
                <Minus size={16} />
              </button>
              <span className="flex-1 text-center font-semibold text-[#3B1F0A]">
                {quantity}
              </span>
              <button
                onClick={incrementQuantity}
                className="flex-1 py-2 px-3 text-[#9F581C] hover:bg-[#EAD7B5] transition-colors duration-200"
              >
                <Plus size={16} />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-gradient-to-r from-[#9F581C] to-[#DDCCA1] text-white py-2 px-3 rounded-lg font-semibold hover:from-[#DDCCA1] hover:to-[#9F581C] transition-all duration-300 text-sm"
            >
              Add to Cart
            </button>
          )}

          <div
            onClick={handleViewDetails}
            className="flex justify-center items-center p-2 border border-[#9F581C] cursor-pointer text-[#9F581C] rounded-lg font-semibold hover:bg-[#9F581C] hover:text-white transition-all duration-300"
          >
            <Eye size={12} />
          </div>
        </div>
                {showRemove && (
          <button
            onClick={() => removeFromWishlist(product.id)}
            className="mt-3 w-full bg-red-500 text-white py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition-all duration-300"
          >
            Remove from Wishlist
          </button>
        )}

      </div>
    </div>
  );
};

export default ProductCard;
