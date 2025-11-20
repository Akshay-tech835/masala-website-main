import { useState, useEffect } from "react";
import { useWishlist } from "../../context/WishlistContext";

import {
  ShoppingCart,
  Star,
  Truck,
  Shield,
  ChefHat,
  Filter,
  ChevronRight,
  ChevronLeft,
  Ribbon,
  Leaf,

  
} from "lucide-react";


import Products from "../Products/Products";
import banner from "/banner.png";
import banner2 from "/banner2.png";
import red from "/red.jpg";
import co from "/co.jpg";
import tur from "/tur.jpg";
import jee from "/jee.jpg";
import cha from "/cha.jpg";
import pan from "/pan.jpg";
import pav from "/pav.jpg";
import raj from "/raj.jpg";
import chat from "/chat.jpg";
import sam from "/sam.jpg";
import ras from "/ras.jpg";
import mas from "/mas.jpg";
import jeer from "/jeer.jpg";
import pep from "/pep.jpg";
import clo from "/clov.jpg";
import hyd from "/hyd.jpg";
import tan from "/tan.jpg";
import tea from "/tea.jpg";
import { useCart } from "../../context/CartContext";


export default function PaneerHome() {
  const { cart, addToCart } = useCart();
  const { wishlist, addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  

  const [selectedType, setSelectedType] = useState("All");
  

 const masalaTypes = [
  { name: "All", count: 18 },
  { name: "Basic Spices", count: 4 },
  { name: "Blended Masalas", count: 5 },
  { name: "South Indian Masalas", count: 3 },
  { name: "Whole Spices", count: 3 },
  { name: "Premium Masalas", count: 3 },
];

 const products = [
  // 🌿 BASIC SPICES
  {
    id: 1,
    name: "Turmeric Rice",
     price: 120,
    weight: "500g",
    rating: 4.8,
    type: "Basic Spices",
    image: tur,
    description: "Fragrant yellow rice made with turmeric and ghee.",
   bestFor: "Perfect with curries, dal, or festive thalis.",
  },
  {
    id: 2,
    name: "Spicy Red Chilli Chutney",
    price: 90,
    weight: "250g",
    rating: 4.6,
    type: "Basic Spices",
    image: red,
    description: "Fiery South Indian chutney made from dry red chillies.",
    bestFor: "Best paired with idli, dosa, or chapati.",
  },
  {
    id: 3,
    name: "Coriander Lemon Rice",
      price: 100,
    weight: "500g",
    rating: 4.7,
    type: "Basic Spices",
    image: co,
    description: "Tangy and fresh lemon rice flavored with coriander and mild spices.",
    bestFor: "Ideal for lunchboxes and light meals.",
  },
  {
    id: 4,
    name: "Jeera Aloo (Cumin Potatoes)",
     price: 110,
    weight: "500g",
    rating: 4.5,
    type: "Basic Spices",
    image: jee,
    description: "Simple and flavorful potato dish seasoned with cumin.",
   bestFor: "Best served with roti or poori as a quick meal.",
  },

  // 🍛 BLENDED MASALAS
  {
    id: 5,
    name: "Chana Masala",
   price: 140,
    weight: "500g",
    rating: 4.9,
    type: "Blended Masalas",
    image: cha,
    description: "Authentic North Indian chickpea curry with tangy tomato gravy.",
    bestFor: "Perfect for lunch with rice or bhature.",
  },
  {
    id: 6,
    name: "Paneer Tikka Masala",
    price: 160,
    weight: "500g",
    rating: 4.9,
    type: "Blended Masalas",
    image: pan,
    description: "Grilled paneer cubes simmered in spicy, creamy masala.",
    bestFor: "Best with naan or butter roti.",
  },
  {
    id: 7,
    name: "Pav Bhaji",
    price: 130,
    weight: "500g",
    rating: 4.8,
    type: "Blended Masalas",
    image: pav,
    description: "Mumbai’s favorite street food made with blended pav bhaji masala.",
    bestFor: "Perfect for evening snacks and gatherings.",
  },
  {
    id: 8,
    name: "Rajma Masala",
     price: 150,
    weight: "500g",
    rating: 4.9,
    type: "Blended Masalas",
    image: raj,
    description: "Rich and comforting red kidney bean curry with flavorful spices.",
    bestFor: "Perfect with steamed rice or jeera rice.",
  },
  {
    id: 9,
    name: "Chat Masala Sprinkled Salad",
       price: 90,
    weight: "250g",
    rating: 4.5,
    type: "Blended Masalas",
    image: chat,
    description: "Refreshing fruit and vegetable salad with chat masala.",
    bestFor: "Great as a light starter or side dish.",
  },

  // 🌶️ SOUTH INDIAN MASALAS
  {
    id: 10,
    name: "Sambar",
    price: 130,
    weight: "500g",
    rating: 4.7,
    type: "South Indian Masalas",
    image: sam,
    description: "Traditional lentil-based South Indian stew.",
   bestFor: "Best with idli, dosa, or rice.",
  },
  {
    id: 11,
    name: "Rasam",
     price: 120,
    weight: "500g",
    rating: 4.6,
    type: "South Indian Masalas",
    image: ras,
    description: "Spicy, tangy soup made with tamarind and spices.",
    bestFor: "Perfect as a light soup or with rice.",
  },
  {
    id: 12,
    name: "Masala Dosa Filling",
     price: 110,
    weight: "500g",
    rating: 4.8,
    type: "South Indian Masalas",
    image: mas,
    description: "Spicy potato filling for crispy South Indian dosas.",
    bestFor: "Perfect for dosas or sandwiches.",
  },

  // 🌰 WHOLE SPICES
  {
    id: 13,
    name: "Jeera Rice",
    price: 100,
    weight: "500g",
    rating: 4.7,
    type: "Whole Spices",
    image: jeer,
    description: "Fluffy basmati rice flavored with cumin seeds.",
    bestFor: "Best with dal tadka or paneer curry.",
  },
  {
    id: 14,
    name: "Pepper Rasam",
    price: 120,
    weight: "500g",
    rating: 4.8,
    type: "Whole Spices",
    image: pep,
    description: "South Indian soup with crushed black pepper.",
    bestFor: "Best for cold days or digestive relief.",
  },
  {
    id: 15,
    name: "Clove Biryani",
  price: 160,
    weight: "500g",
    rating: 4.9,
    type: "Whole Spices",
    image: clo,
    description: "Aromatic biryani cooked with cloves and basmati rice.",
   bestFor: "Perfect for festive feasts and family dinners.",
  },

  // 💎 PREMIUM MASALAS
  {
    id: 16,
    name: "Hyderabadi Biryani",
    price: 200,
    weight: "1kg",
    rating: 5.0,
    type: "Premium Masalas",
    image: hyd,
    description: "Layered rice and meat dish with premium spices.",
    bestFor: "Perfect for celebrations and dinner feasts.",
  },
  {
    id: 17,
    name: "Tandoori Chicken",
    price: 180,
    weight: "1kg",
    rating: 4.9,
    type: "Premium Masalas",
    image: tan,
    description: "Grilled chicken marinated in tandoori masala.",
    bestFor: "Perfect for BBQ nights and parties.",
  },
  {
    id: 18,
    name: "Masala Tea",
    price: 100,
    weight: "250g",
    rating: 4.8,
    type: "Premium Masalas",
    image: tea,
    description: "Aromatic Indian tea made with premium masala blend.",
    bestFor: "Perfect for mornings and evening refreshments.",
  }
];






  const filteredProducts =
    selectedType === "All"
      ? products
      : products.filter((p) => p.type === selectedType);

  
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: banner,
      title: "Fresh Paneer, Delivered Daily",
      description:
        "Premium quality paneer made from 100% pure milk. Farm-fresh and delivered to your doorstep.",
      gradient: "from-blue-400 via-pink-300 to-sky-400",
    },
    // {
    //   image: banner2,
    //   title: "Pure & Authentic Taste",
    //   description:
    //     "Experience the rich, creamy texture of traditionally made paneer. Perfect for every recipe.",
    //   gradient: "from-purple-400 via-pink-300 to-orange-400",
    // },
  ];

  // Auto-advance slides every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-pink-50 to-sky-100 pt-24">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8 py-6 sm:py-12">
  <div className="relative rounded-none sm:rounded-3xl overflow-hidden shadow-2xl">
    {/* Slides Container */}
    <div className="relative w-full">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`transition-opacity duration-700 ease-in-out ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title || `Slide ${index + 1}`}
            className="w-full h-auto object-cover block"
          />
        </div>
      ))}
    </div>

    {/* Prev Button */}
    <button
      onClick={prevSlide}
      className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/40 hover:bg-white/60 backdrop-blur-sm text-white p-1.5 sm:p-2 rounded-full transition z-20"
    >
      <ChevronLeft size={24} />
    </button>

    {/* Next Button */}
    <button
      onClick={nextSlide}
      className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/40 hover:bg-white/60 backdrop-blur-sm text-white p-1.5 sm:p-2 rounded-full transition z-20"
    >
      <ChevronRight size={24} />
    </button>

    {/* Dot Indicators */}
    <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 sm:space-x-3 z-20">
      {slides.map((_, index) => (
        <button
          key={index}
          onClick={() => goToSlide(index)}
          className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
            index === currentSlide
              ? "bg-white w-6 sm:w-8"
              : "bg-white/50 hover:bg-white/75"
          }`}
        />
      ))}
    </div>
  </div>
</section>


     {/* Features Section */}
<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
  <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-center">

    {/* Premium Quality */}
    <div className="flex flex-col items-center space-y-3">
      <div className="bg-red-100 p-6 rounded-full flex items-center justify-center">
        <Ribbon className="w-10 h-10 text-red-500" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900">Premium Quality</h3>
      <p className="text-gray-600 text-sm">100% pure and authentic spices</p>
    </div>

    {/* Natural & Fresh */}
    <div className="flex flex-col items-center space-y-3">
      <div className="bg-red-100 p-6 rounded-full flex items-center justify-center">
        <Leaf className="w-10 h-10 text-red-500" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900">Natural & Fresh</h3>
      <p className="text-gray-600 text-sm">No artificial colors or preservatives</p>
    </div>

    {/* Fast Delivery */}
    <div className="flex flex-col items-center space-y-3">
      <div className="bg-red-100 p-6 rounded-full flex items-center justify-center">
        <Truck className="w-10 h-10 text-red-500" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900">Fast Delivery</h3>
      <p className="text-gray-600 text-sm">Quick and safe doorstep delivery</p>
    </div>

    {/* Quality Assured */}
    <div className="flex flex-col items-center space-y-3">
      <div className="bg-red-100 p-6 rounded-full flex items-center justify-center">
        <Shield className="w-10 h-10 text-red-500" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900">Quality Assured</h3>
      <p className="text-gray-600 text-sm">Tested and certified products</p>
    </div>

  </div>
</section>



     {/* Products Section with Filter */}
<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
  <div className="flex items-center justify-between mb-8">
    <h2 className="text-3xl font-bold bg-gradient-to-r from-[#9F581C] to-[#DDCCA1] bg-clip-text text-transparent">
      Our EverRuchi & Spice Range
    </h2>
    <div className="flex items-center space-x-2 text-[#6B4A1C]">
      <Filter className="w-5 h-5" />
      <span className="text-sm font-medium">Filter by Type</span>
    </div>
  </div>

  {/* Filter Buttons */}
  <div className="flex flex-wrap gap-3 mb-8">
    {masalaTypes.map((type) => (
      <button
        key={type.name}
        onClick={() => setSelectedType(type.name)}
        className={`px-5 py-2.5 rounded-full font-medium transition shadow-sm ${
          selectedType === type.name
            ? "bg-gradient-to-r from-[#9F581C] to-[#DDCCA1] text-white shadow-md"
            : "bg-white bg-opacity-70 backdrop-blur-sm text-[#4B2E05] hover:bg-[#F6ECD3] border border-[#E6D7B3]"
        }`}
      >
        {type.name}
        <span className="ml-2 text-sm opacity-75">({type.count})</span>
      </button>
    ))}
  </div>

  {/* Products Grid */}
  <Products products={filteredProducts} />
</section>
{/* Customer Testimonials */}
<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-yellow-50 rounded-3xl mt-12">
  <h2 className="text-3xl font-bold text-center text-[#4B2E05]">
    What Our Customers Say
  </h2>
  <p className="text-center text-[#6B4A1C] mt-2">
    Join thousands of satisfied customers who trust Ever Ruchi Masala
  </p>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
    {/* Testimonial 1 */}
    <div className="bg-white p-6 rounded-xl shadow-lg border border-[#E6D7B3]">
      <div className="flex items-center space-x-4 mb-4">
        <img
          src="https://randomuser.me/api/portraits/women/68.jpg"
          alt="Priya Sharma"
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h3 className="font-semibold text-[#4B2E05]">Priya Sharma</h3>
          <p className="text-sm text-[#6B4A1C]">Mumbai</p>
        </div>
      </div>
      <div className="flex items-center mb-4 text-yellow-500">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4" />
        ))}
      </div>
      <p className="text-[#4B2E05] text-sm">
        "The quality of spices is exceptional! My curries have never tasted better. Highly recommend Ever Ruchi Masala."
      </p>
    </div>

    {/* Testimonial 2 */}
    <div className="bg-white p-6 rounded-xl shadow-lg border border-[#E6D7B3]">
      <div className="flex items-center space-x-4 mb-4">
        <img
          src="https://randomuser.me/api/portraits/men/65.jpg"
          alt="Rajesh Kumar"
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h3 className="font-semibold text-[#4B2E05]">Rajesh Kumar</h3>
          <p className="text-sm text-[#6B4A1C]">Delhi</p>
        </div>
      </div>
      <div className="flex items-center mb-4 text-yellow-500">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4" />
        ))}
      </div>
      <p className="text-[#4B2E05] text-sm">
        "Authentic taste and aroma. These spices remind me of my grandmother's cooking. Pure and fresh!"
      </p>
    </div>

    {/* Testimonial 3 */}
    <div className="bg-white p-6 rounded-xl shadow-lg border border-[#E6D7B3]">
      <div className="flex items-center space-x-4 mb-4">
        <img
          src="https://randomuser.me/api/portraits/women/65.jpg"
          alt="Anita Patel"
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h3 className="font-semibold text-[#4B2E05]">Anita Patel</h3>
          <p className="text-sm text-[#6B4A1C]">Ahmedabad</p>
        </div>
      </div>
      <div className="flex items-center mb-4 text-yellow-500">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4" />
        ))}
      </div>
      <p className="text-[#4B2E05] text-sm">
        "Best masala brand I've ever used. The garam masala is absolutely perfect. Will order again!"
      </p>
    </div>
  </div>
</section>

    </div>
  );
}
