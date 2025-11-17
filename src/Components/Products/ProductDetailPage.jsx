import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { productData } from "../../data/productData";
import { Heart, ShoppingCart, Star, Shield, Package } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";



const ProductDetailPage = () => {
  const { id } = useParams();
  const product = productData.find((p) => p.id === parseInt(id));
  const { addToCart } = useCart();
const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();

  const defaultImages = [
    "/bgDeco3.png",
    "/bgDeco3.png",
    "/bgDeco3.png",
    "/bgDeco3.png",
  ];

  const thumbnails = product?.images?.length ? product.images : defaultImages;

 const [mainImage, setMainImage] = useState(product?.mainImage || product?.images[0]);

  const [openSection, setOpenSection] = useState("shipping");
  const [selectedWeight, setSelectedWeight] = useState("500g");
  const [quantity, setQuantity] = useState(1);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7E9D7] text-[#9F581C] font-semibold text-lg ">
        Product not found. Please select a product from the list.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F7E9D7] to-[#EAD7B5] py-10 px-4 md:px-8 lg:px-20 pt-34">
      <div className="max-w-7xl mx-auto mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left Section - Images */}
        <div className="flex flex-col gap-4">
          <div className="relative w-full h-[450px] bg-white rounded-2xl shadow-xl overflow-hidden group">
            <img
              src={mainImage}
              alt={product.name}
              className="w-full h-full object-contain p-8 transition-transform duration-500 group-hover:scale-110"
            />
            {product.discount && (
              <div className="absolute top-4 left-4 bg-[#9F581C] text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                {product.discount}% OFF
              </div>
            )}
          </div>

          {/* Thumbnails */}
          <div className="grid grid-cols-4 gap-3">
            {thumbnails.map((src, i) => (
              <div
                key={i}
                className={`relative w-full h-24 rounded-xl border-2 cursor-pointer transition-all duration-300 overflow-hidden ${
                  mainImage === src
                    ? "border-[#9F581C] shadow-lg scale-105"
                    : "border-[#EAD7B5] hover:border-[#9F581C] hover:shadow-md"
                }`}
                onClick={() => setMainImage(src)}
              >
                <img
                  src={src}
                  alt={`Thumbnail ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* 🧑‍🍳 Cooking Instruction Video (Placed right below thumbnails) */}
          <div className="mt-6 bg-white/70 rounded-2xl p-5 shadow-md border border-[#EAD7B5]">
            <h2 className="text-xl font-bold text-[#3B1F0A] mb-3 flex items-center gap-2">
              🍳 Cooking Instruction Video
            </h2>
            {product.instructionVideo ? (
  <div className="aspect-video rounded-xl overflow-hidden shadow-md">
    <iframe
      src={product.instructionVideo}
      title="Cooking Instruction Video"
      className="w-full h-full"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    ></iframe>
  </div>
) : (
  <div className="aspect-video rounded-xl overflow-hidden bg-gray-200 flex items-center justify-center text-[#9F581C] font-semibold">
    Cooking instruction video coming soon!
  </div>
)}

          </div>
        </div>

        {/* Right Section - Details */}
        <div className="flex flex-col gap-6">
          {/* Product Title */}
          <div>
            <h1 className="text-4xl font-bold text-[#3B1F0A] mb-2">
              {product.name}
            </h1>
            <p className="text-lg text-[#9F581C] font-medium mb-3">
              {product.tagline || "100% Pure & Aromatic"}
            </p>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    className="fill-yellow-500 text-yellow-500"
                  />
                ))}
              </div>
              <span className="text-sm text-gray-700">
                ({product.rating || "4.8"} / 5)
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-[#EAD7B5]">
            <p className="text-sm text-[#3B1F0A] leading-relaxed">
              {product.description ||
                "A rich blend of premium ground spices that brings authentic Indian flavors to your kitchen."}
            </p>
          </div>

          {/* Price */}
          <div className="bg-gradient-to-r from-[#9F581C] to-[#DDCCA1] rounded-xl p-5 text-white shadow-lg">
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold">
                ₹{product.price || "0.00"}
              </span>
              {product.originalPrice && (
                <span className="text-xl line-through opacity-80">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>
            <p className="text-sm mt-2 opacity-90">Inclusive of all taxes</p>
          </div>

          {/* Weight & Quantity */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#3B1F0A] mb-2">
                Select Weight
              </label>
              <select
                value={selectedWeight}
                onChange={(e) => setSelectedWeight(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-[#9F581C] bg-white text-[#3B1F0A] font-medium focus:outline-none focus:ring-2 focus:ring-[#DDCCA1] cursor-pointer transition"
              >
                <option>250g</option>
                <option>500g</option>
                <option>1kg</option>
                <option>2kg</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#3B1F0A] mb-2">
                Quantity
              </label>
              <div className="flex items-center border-2 border-[#9F581C] rounded-xl overflow-hidden bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 text-[#9F581C] font-bold hover:bg-[#F1D9B0] transition"
                >
                  -
                </button>
                <span className="flex-1 text-center font-bold text-[#3B1F0A]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 text-[#9F581C] font-bold hover:bg-[#F1D9B0] transition"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
  onClick={() =>
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice || product.price,
      quantity: quantity,
      image: product.images?.[0] || "/default.png",
      category: product.category || "General",
      weight: selectedWeight,
      inStock: product.inStock ?? true, // ✅ important
    })
  }
  className="flex-1 px-6 py-4 flex items-center justify-center gap-2 rounded-xl bg-[#9F581C] text-white font-bold text-lg hover:bg-[#7A3E10] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
>
  <ShoppingCart size={22} />
  Add to Cart
</button>

           <button
  onClick={() => {
    const itemInWishlist = wishlist.some((item) => item.id === product.id);
    if (itemInWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist({
        id: product.id,
        name: product.name,
        image: product.image || product.img || product.imageUrl || product.mainImage,
        price: product.price || product.cost || 0,
      });
    }
  }}
  className={`px-6 py-4 rounded-xl border-2 font-bold transition-all duration-300 shadow-md flex items-center justify-center gap-2 ${
    wishlist.some((item) => item.id === product.id)
      ? "bg-[#9F581C] text-white border-[#9F581C]"
      : "border-[#9F581C] text-[#9F581C] hover:bg-[#9F581C] hover:text-white"
  }`}
>
  <Heart
    size={22}
    className={`transition-transform duration-300 ${
      wishlist.some((item) => item.id === product.id)
        ? "fill-white scale-110"
        : "fill-none"
    }`}
  />
  {wishlist.some((item) => item.id === product.id)
    ? "Added to Wishlist"
    : "Add to Wishlist"}
</button>



          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-lg p-3 border border-[#EAD7B5]">
              <Shield size={20} className="text-[#9F581C]" />
              <span className="text-sm font-medium text-[#3B1F0A]">
                100% Authentic
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-lg p-3 border border-[#EAD7B5]">
              <Package size={20} className="text-[#9F581C]" />
              <span className="text-sm font-medium text-[#3B1F0A]">
                Freshly Packed
              </span>
            </div>
          </div>

          {/* Collapsible Sections */}
          <div className="flex flex-col gap-3 mt-4">
            {/* Info */}
            <div className="bg-white rounded-xl border-2 border-[#EAD7B5] overflow-hidden shadow-md">
              <div
                className="p-4 cursor-pointer hover:bg-[#F1D9B0]/30 transition"
                onClick={() => toggleSection("info")}
              >
                <h3 className="font-bold text-[#3B1F0A] flex justify-between items-center text-lg">
                  Product Information
                  <span className="text-2xl text-[#9F581C]">
                    {openSection === "info" ? "−" : "+"}
                  </span>
                </h3>
              </div>
              {openSection === "info" && (
                <div className="px-4 pb-4 text-sm text-[#3B1F0A] leading-relaxed">
                  <p>
                    <strong>Best For:</strong> Curries, biryanis, gravies, and
                    dry masalas.
                  </p>
                  <p>
                    <strong>Storage:</strong> Store in a cool, dry place away
                    from sunlight.
                  </p>
                  <p>
                    <strong>Nutritional Info:</strong> All-natural, no
                    preservatives.
                  </p>
                </div>
              )}
            </div>

            {/* Shipping */}
            <div className="bg-white rounded-xl border-2 border-[#EAD7B5] overflow-hidden shadow-md">
              <div
                className="p-4 cursor-pointer hover:bg-[#F1D9B0]/30 transition"
                onClick={() => toggleSection("shipping")}
              >
                <h3 className="font-bold text-[#3B1F0A] flex justify-between items-center text-lg">
                  Shipping & Returns
                  <span className="text-2xl text-[#9F581C]">
                    {openSection === "shipping" ? "−" : "+"}
                  </span>
                </h3>
              </div>
              {openSection === "shipping" && (
                <div className="px-4 pb-4 text-sm text-[#3B1F0A] leading-relaxed">
                  <p>
                    <strong>Shipping:</strong> Free delivery on orders above ₹500.
                  </p>
                  <p>
                    <strong>Returns:</strong> 100% satisfaction guaranteed within
                    24 hours.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
