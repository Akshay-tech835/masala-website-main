// src/data/productData.js
//import tur from "/tur.jpg";


import tur from "/tur.jpg";
import powder from "/tur_pow.jpg";
import red from "/red.jpg";
import co from "/co.jpg";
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

export const productData = [
  // 🌿 BASIC SPICES
  {
    id: 1,
    name: "Turmeric Rice",
    type: "Basic Spices",
    price: 120,
    weight: "500g",
    rating: 4.8,
    discount: 10,
    tagline: "Golden Spice of India",
    description:
      "Fragrant yellow rice made with turmeric and ghee.",
    mainImage: tur,
    images: [
      "/tur1.jpg",
     "/tur2.jpg",
     "/tur3.jpg",
     "/tur4.jpg",
    ],
    instructionVideo: "https://www.youtube.com/embed/4wYOu01lHTA?start=1",
  },
  {
    id: 2,
    name: "Spicy Red Chilli Chutney",
    type: "Basic Spices",
    price: 90,
    weight: "250g",
    rating: 4.6,
    discount: 5,
    tagline: "Fiery and Flavorful",
    description:
      "Fiery South Indian chutney made from dry red chillies.",
    mainImage: red,
    images: [
      "/red1.jpg",
      "/red2.jpg",
      "/red3.jpg",
      "/red4.jpg",
    ],
    instructionVideo: "https://www.youtube.com/embed/MJCKiJSD2-A",
  },
  {
    id: 3,
    name: "Coriander Lemon Rice",
    type: "Basic Spices",
    price: 100,
    weight: "500g",
    rating: 4.7,
    discount: 8,
    tagline: "Freshness in Every Bite",
    description:
      "Tangy and fresh lemon rice flavored with coriander and mild spices.",
    mainImage: co,
    images: [
      "/co1.jpg",
      "/co2.jpg",
      "/co3.jpg",
      "/co4.jpg",
    ],
    instructionVideo: "https://www.youtube.com/embed/sWnHfZ7-wKo",
  },
  {
    id: 4,
    name: "Jeera Aloo (Cumin Potatoes)",
    type: "Basic Spices",
    price: 110,
    weight: "500g",
    rating: 4.5,
    discount: 10,
    tagline: "Simple Yet Irresistible",
    description:
      "Simple and flavorful potato dish seasoned with cumin.",
    mainImage: jee,
    images: [
      "/jee1.jpg",
      "/jee2.jpg",
      "/jee3.jpg",
      "/jee4.jpg",
    ],
    instructionVideo: "https://www.youtube.com/embed/wlKN4q3DlHc",
  },

  // 🍛 BLENDED MASALAS
  {
    id: 5,
    name: "Chana Masala",
    type: "Blended Masalas",
    price: 140,
    weight: "500g",
    rating: 4.9,
    discount: 12,
    tagline: "Authentic North Indian Flavor",
    description:
      "Authentic North Indian chickpea curry with tangy tomato gravy.",
    mainImage: cha,
    images: [
     "/cha1.jpg",
     "/cha2.jpg",
     "/cha3.jpg",
     "/cha4.jpg",
    ],
    instructionVideo: "https://www.youtube.com/embed/5OdpRelOCiU",
  },
  {
    id: 6,
    name: "Paneer Tikka Masala",
    type: "Blended Masalas",
    price: 160,
    weight: "500g",
    rating: 4.9,
    discount: 10,
    tagline: "Restaurant Style Delight",
    description:
      "Grilled paneer cubes simmered in spicy, creamy masala.",
    mainImage: pan,
    images: [
      "/pan1.jpg",
      "/pan2.jpg",
      "/pan3.jpg",
      "/pan4.jpg",
    ],
    instructionVideo: "https://www.youtube.com/embed/fohA4X5pYSg",
  },
  {
    id: 7,
    name: "Pav Bhaji",
    type: "Blended Masalas",
    price: 130,
    weight: "500g",
    rating: 4.8,
    discount: 8,
    tagline: "Mumbai’s Iconic Street Taste",
    description:
      "Mumbai’s favorite street food made with blended pav bhaji masala.",
    mainImage: pav,
    images: [
     "/pav1.jpg",
     "/pav2.jpg",
     "/pav3.jpg",
     "/pav4.jpg",
    ],
    instructionVideo: "https://www.youtube.com/embed/gkH2eqFb_YE",
  },
  {
    id: 8,
    name: "Rajma Masala",
    type: "Blended Masalas",
    price: 150,
    weight: "500g",
    rating: 4.9,
    discount: 10,
    tagline: "Comfort in Every Bite",
    description:
      "Rich and comforting red kidney bean curry with flavorful spices.",
    mainImage: raj,
    images: [
      "/raj1.jpg",
      "/raj2.jpg",
      "/raj3.jpg",
      "/raj4.jpg",
    ],
    instructionVideo: "https://www.youtube.com/embed/8IOZ7-32Q3Y",
  },
  {
    id: 9,
    name: "Chat Masala Sprinkled Salad",
    type: "Blended Masalas",
    price: 90,
    weight: "250g",
    rating: 4.5,
    discount: 5,
    tagline: "Tangy & Refreshing Twist",
    description:
      "Refreshing fruit and vegetable salad with chat masala.",
    mainImage: chat,
    images: [
      "/chat1.jpg",
      "/chat2.jpg",
      "/chat3.jpg",
      "/chat4.jpg",

    ],
    instructionVideo: "https://www.youtube.com/embed/ScuHxGs36IQ",
  },

  // 🌶️ SOUTH INDIAN MASALAS
  {
    id: 10,
    name: "Sambar",
    type: "South Indian Masalas",
    price: 130,
    weight: "500g",
    rating: 4.7,
    discount: 10,
    tagline: "Traditional South Indian Taste",
    description:
      "Traditional lentil-based South Indian stew.",
    mainImage: sam,
    images: [
      "/sam1.jpg",
      "/sam2.jpg",
      "/sam3.jpg",
      "/sam4.jpg",
    ],
    instructionVideo: "https://www.youtube.com/embed/B-xRb7NHyMk",
  },
  {
    id: 11,
    name: "Rasam",
    type: "South Indian Masalas",
    price: 120,
    weight: "500g",
    rating: 4.6,
    discount: 8,
    tagline: "Spicy, Tangy, Comforting",
    description:
      "Spicy, tangy soup made with tamarind and spices.",
    mainImage: ras,
    images: [
      "/ras1.jpg",
      "/ras2.jpg",
      "/ras3.jpg",
      "/ras4.jpg",
    ],
    instructionVideo: "https://www.youtube.com/embed/e9qVOiZ9o5s",
  },
  {
    id: 12,
    name: "Masala Dosa Filling",
    type: "South Indian Masalas",
    price: 110,
    weight: "500g",
    rating: 4.8,
    discount: 7,
    tagline: "Crispy Dosa’s Best Partner",
    description:
      "Spicy potato filling for crispy South Indian dosas.",
    mainImage: mas,
    images: [
      "/mas1.jpg",
      "/mas2.jpg",
      "/mas3.jpg",
      "/mas4.jpg",
    ],
    instructionVideo: "https://www.youtube.com/embed/qp6cuYSV_50",
  },

  // 🌰 WHOLE SPICES
  {
    id: 13,
    name: "Jeera Rice",
    type: "Whole Spices",
    price: 100,
    weight: "500g",
    rating: 4.7,
    discount: 5,
    tagline: "Fragrant & Fluffy Rice",
    description:
      "Fluffy basmati rice flavored with cumin seeds.",
    mainImage: jeer,
    images: [
      "/jeer1.jpg",
      "/jeer2.jpg",
      "/jeer3.jpg",
      "/jeer4.jpg",
    ],
    instructionVideo: "https://www.youtube.com/embed/zvn17Jgk6mE",
  },
  {
    id: 14,
    name: "Pepper Rasam",
    type: "Whole Spices",
    price: 120,
    weight: "500g",
    rating: 4.8,
    discount: 10,
    tagline: "Healing & Spicy Soup",
    description:
      "South Indian soup with crushed black pepper.",
    mainImage: pep,
    images: [
      "/pep1.jpg",
      "/pep2.jpg",
      "/pep3.jpg",
      "/pep4.jpg",
        ],
    instructionVideo: "https://www.youtube.com/embed/EhFJcQwxWf0",
  },
  {
    id: 15,
    name: "Clove Biryani",
    type: "Whole Spices",
    price: 160,
    weight: "500g",
    rating: 4.9,
    discount: 12,
    tagline: "Aromatic Royal Biryani",
    description:
      "Aromatic biryani cooked with cloves and basmati rice.",
    mainImage: clo,
    images: [
      "/clo1.jpg",
      "/clo2.jpg",
      "/clo3.jpg",
      "/clo4.jpg",
    ],
    instructionVideo: "https://www.youtube.com/embed/x4OMnLB_IcA",
  },

  // 💎 PREMIUM MASALAS
  {
    id: 16,
    name: "Hyderabadi Biryani",
    type: "Premium Masalas",
    price: 200,
    weight: "1kg",
    rating: 5.0,
    discount: 15,
    tagline: "The King of Biryanis",
    description:
      "Layered rice and meat dish with premium spices.",
    mainImage: hyd,
    images: [
      "/hyd1.jpg",
      "/hyd2.jpg",
      "/hyd3.jpg",
      "/hyd4.jpg",
    ],
    instructionVideo: "https://www.youtube.com/embed/uXf3xXeu1x4",
  },
  {
    id: 17,
    name: "Tandoori Chicken",
    type: "Premium Masalas",
    price: 180,
    weight: "1kg",
    rating: 4.9,
    discount: 10,
    tagline: "Smoky & Spicy Delight",
    description:
      "Grilled chicken marinated in tandoori masala.",
    mainImage: tan,
    images: [
      "/tan1.jpg",
      "/tan2.jpg",
      "/tan3.jpg",
      "/tan4.jpg",
    ],
    instructionVideo: "https://www.youtube.com/embed/x0iY9ErPdmE",
  },
  {
    id: 18,
    name: "Masala Tea",
    type: "Premium Masalas",
    price: 100,
    weight: "250g",
    rating: 4.8,
    discount: 5,
    tagline: "Aromatic Indian Tea Blend",
    description:
      "Aromatic Indian tea made with premium masala blend.",
    mainImage: tea,
    images: [
      "/tea1.jpg",
       "/tea2.jpg",
        "/tea3.jpg",
         "/tea4.jpg",
    ],
    instructionVideo: "https://www.youtube.com/embed/L6eU7qynU88",
  },
];



