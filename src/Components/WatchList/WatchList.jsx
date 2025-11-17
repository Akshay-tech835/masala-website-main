import React, { useState } from "react";
import {
  Heart,
  Star,
  ShoppingCart,
  Trash2,
  Eye,
  Sparkles,
  Filter,
  Package,
} from "lucide-react";
import { Link } from "react-router-dom";

const PaneerWishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      name: "Premium Fresh Paneer",
      price: 180,
      originalPrice: 225,
      image:
        "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=300&fit=crop",
      rating: 4.8,
      reviews: 234,
      category: "Fresh Paneer",
      weight: "250g",
      inStock: true,
      description: "Soft, moist paneer perfect for curries",
    },
    {
      id: 2,
      name: "Organic Fresh Paneer",
      price: 220,
      originalPrice: 260,
      image:
        "https://images.unsplash.com/photo-1628963791796-8829e2ccec7e?w=300&h=300&fit=crop",
      rating: 4.9,
      reviews: 156,
      category: "Organic",
      weight: "300g",
      inStock: true,
      description: "100% organic milk, freshly made",
    },
    {
      id: 3,
      name: "Royal Malai Paneer",
      price: 250,
      originalPrice: 300,
      image:
        "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&h=300&fit=crop",
      rating: 4.9,
      reviews: 189,
      category: "Malai Paneer",
      weight: "250g",
      inStock: false,
      description: "Rich, creamy, made with full-cream milk",
    },
    {
      id: 4,
      name: "Tikka Paneer Block",
      price: 200,
      originalPrice: 240,
      image:
        "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300&h=300&fit=crop",
      rating: 4.7,
      reviews: 97,
      category: "Hard Paneer",
      weight: "250g",
      inStock: true,
      description: "Firm texture, perfect for grilling",
    },
  ]);

  const [filter, setFilter] = useState("all");

  const removeFromWishlist = (id) => {
    setWishlistItems((items) => items.filter((item) => item.id !== id));
  };

  const filteredItems = wishlistItems.filter((item) => {
    if (filter === "all") return true;
    if (filter === "inStock") return item.inStock;
    if (filter === "outOfStock") return !item.inStock;
    return item.category.toLowerCase().includes(filter.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dae3e5] to-[#bbd1ea]">
      <div className="relative max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-12 mt-20">
          <div className="flex items-center justify-center gap-3 mb-3">
            <h1 className="text-3xl md:text-5xl font-bold text-[#04080f]">
              My Wishlist
            </h1>
            <Heart className="w-8 h-8 text-[#507dbc] fill-current animate-pulse" />
          </div>
        </div>

        {/* Controls */}
        {/* <div className="flex flex-col md:flex-row items-center justify-end mb-4 ">
          <div className="text-base font-semibold text-[#507dbc] rounded-xl  bg-white  px-6 py-3 shadow-md border border-[#bbd1ea]">
            <p className="flex items-center gap-2">
              <Package size={18} />
              Items: {wishlistItems.length}
            </p>
            <p className="text-lg mt-1">
              Total:{" "}
              <span className="text-[#04080f]">
                ₹{wishlistItems.reduce((sum, item) => sum + item.price, 0)}
              </span>
            </p>
          </div>
        </div> */}

        {/* Wishlist Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative bg-white rounded-2xl overflow-hidden hover:scale-105 transition-all duration-500 shadow-xl hover:shadow-2xl border-2 border-[#bbd1ea] w-[280px]"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#507dbc]/5 to-[#a1c6ea]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Stock status badge */}
              <div
                className={`absolute top-3 left-3 z-10 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg ${
                  item.inStock
                    ? "bg-gradient-to-r from-green-400 to-green-500 text-white"
                    : "bg-gradient-to-r from-red-400 to-red-500 text-white"
                }`}
              >
                {item.inStock ? "✓ In Stock" : "✗ Out of Stock"}
              </div>

              {/* Remove button */}
              <button
                onClick={() => removeFromWishlist(item.id)}
                className="absolute top-3 right-3 z-10 p-2 bg-white rounded-full border-2 border-[#507dbc] text-[#507dbc] hover:bg-red-500 hover:text-white hover:border-red-500 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              {/* Image Section */}
              <div className="relative h-48 bg-gradient-to-br from-[#dae3e5] to-[#bbd1ea] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>

                {/* Weight Badge */}
                <div className="absolute bottom-3 right-3 bg-[#507dbc] text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                  {item.weight}
                </div>
              </div>

              {/* Content Section */}
              <div className="p-4 space-y-3">
                {/* Category */}
                <span className="inline-block text-xs font-semibold text-[#507dbc] bg-[#bbd1ea]/30 px-3 py-1 rounded-full">
                  {item.category}
                </span>

                {/* Product Name */}
                <h3 className="text-lg font-bold text-[#04080f] group-hover:text-[#507dbc] transition-colors leading-tight">
                  {item.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(item.rating)
                            ? "text-yellow-400 fill-current"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-[#04080f]">
                    {item.rating}
                  </span>
                  <span className="text-xs text-gray-500">
                    ({item.reviews})
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-gray-600 line-clamp-2">
                  {item.description}
                </p>

                {/* Price Section */}
                <div className="flex items-center gap-2 pt-2 border-t border-[#bbd1ea]">
                  <span className="text-2xl font-bold text-[#507dbc]">
                    ₹{item.price}
                  </span>
                  <span className="text-sm text-gray-400 line-through">
                    ₹{item.originalPrice}
                  </span>
                  <span className="ml-auto text-xs bg-gradient-to-r from-[#507dbc] to-[#a1c6ea] text-white px-2 py-1 rounded-full font-bold shadow">
                    {Math.round((1 - item.price / item.originalPrice) * 100)}%
                    OFF
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <button
                    disabled={!item.inStock}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm transition-all duration-300 shadow-md ${
                      item.inStock
                        ? "bg-gradient-to-r from-[#507dbc] to-[#a1c6ea] text-white hover:shadow-xl hover:scale-105"
                        : "bg-gray-200 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {item.inStock ? "Add to Cart" : "Notify Me"}
                  </button>
                  <Link
                    to="/productdetails"
                    className="p-3 bg-white rounded-xl border-2 border-[#507dbc] text-[#507dbc] hover:bg-[#507dbc] hover:text-white transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <Eye className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 bg-white/60 backdrop-blur-sm rounded-3xl border-2 border-[#bbd1ea] shadow-xl">
            <Heart className="w-20 h-20 text-[#a1c6ea] mx-auto mb-4 animate-pulse" />
            <h3 className="text-2xl font-bold text-[#04080f] mb-2">
              No items found
            </h3>
            <p className="text-[#507dbc] text-lg">
              Try adjusting your filters or add some paneer to your wishlist
            </p>
          </div>
        )}

        {/* Footer actions */}
        {filteredItems.length > 0 && (
          <div className="mt-12 flex flex-col md:flex-row gap-4 items-center justify-center">
            <Link
              to="/cart"
              className="px-8 py-4 flex items-center gap-3 bg-gradient-to-r from-[#507dbc] to-[#a1c6ea] text-white font-bold text-lg rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 transform"
            >
              <ShoppingCart className="w-5 h-5" />
              Add All to Cart
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaneerWishlist;
