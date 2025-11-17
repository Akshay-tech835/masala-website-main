import React, { useState } from "react";
import { ShoppingCart } from "lucide-react";
import ProductCard from "./ProductCard";
import { useCart } from "../../context/CartContext";

// ✅ Dummy product data (for display only)
const products = [
  { id: 1, name: "Foxtail Millet", price: 169, image: "https://via.placeholder.com/200x200?text=Foxtail", category: "Millets" },
  { id: 2, name: "Barnyard Millet", price: 199, image: "https://via.placeholder.com/200x200?text=Barnyard", category: "Millets" },
  { id: 3, name: "Organic Honey", price: 249, image: "https://via.placeholder.com/200x200?text=Honey", category: "Honey & Oils" },
  { id: 4, name: "Almonds", price: 499, image: "https://via.placeholder.com/200x200?text=Almonds", category: "Dry Fruits" },
  { id: 5, name: "Spices Mix", price: 129, image: "https://via.placeholder.com/200x200?text=Spices", category: "Spices" },
];

const categories = ["All", "Millets", "Dry Fruits", "Honey & Oils", "Spices"];

const ProductListingPage = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { cart, addToCart, removeFromCart, isInCart } = useCart();

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#f0f4f0] flex pt-24">
      {/* Sidebar */}
      <aside className="hidden lg:block w-64 p-6 bg-white shadow-md mt-16">
        <h2 className="text-lg font-bold text-[#2F4F2F] mb-4">Categories</h2>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li
              key={cat}
              className={`cursor-pointer px-3 py-2 rounded-lg ${
                selectedCategory === cat
                  ? "bg-[#556B2F] text-white"
                  : "text-[#2F4F2F] hover:bg-[#8FBC8F]/30"
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </li>
          ))}
        </ul>

        {/* ✅ Cart Summary */}
        <div className="mt-10 p-4 bg-[#f8f8f8] rounded-lg shadow-sm">
          <div className="flex items-center gap-2 text-[#2F4F2F] font-medium">
            <ShoppingCart size={20} />
            <span>Cart ({cart.length})</span>
          </div>
          {cart.length > 0 ? (
            <ul className="mt-3 space-y-1 text-sm text-[#2F4F2F]">
              {cart.map((item) => (
                <li key={item.id} className="flex justify-between items-center">
                  <span>{item.name}</span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:underline"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500 mt-2">No items yet.</p>
          )}
        </div>
      </aside>

      {/* Main Section */}
      <main className="flex-1 p-6 mt-20">
        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              inCart={isInCart(product.id)}
              onAdd={() => addToCart(product)}
              onRemove={() => removeFromCart(product.id)}
            />
          ))}

          {filteredProducts.length === 0 && (
            <p className="text-[#2F4F2F] col-span-full text-center">
              No products found.
            </p>
          )}
        </div>
      </main>
    </div>
  );
};

export default ProductListingPage;
