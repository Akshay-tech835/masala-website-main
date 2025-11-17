import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./Components/Home/Home";
import WatchList from "./Components/WatchList/WatchList";
import Cart from "./Components/Cart/Cart";
import Account from "./Components/Account/Account";
import Categories from "./Components/Categories/Categories";
import Products from "./Components/Products/Products";
import NavBar from "./Components/NavBar/NavBar";
import Footer from "./Components/Footer/Footer";
import CategoriesPage from "./Components/Categories/CategoriesPage";
import ProductDetailPage from "./Components/Products/ProductDetailPage";
import ProductListingPage from "./Components/Products/ProductListingPage";
import CheckOut from "./Components/Cart/CheckOut";
import Tracker from "./Components/Orders/Tracker";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import DeliveryInfo from "./pages/DeliveryInfo";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";

function App() {
  return (
    <>
    <CartProvider> {/* ✅ wrap your entire app */}
      <WishlistProvider>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/productdetails/:id" element={<ProductDetailPage />} />
        <Route path="/delivery" element={<DeliveryInfo />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/wishlist" element={<WatchList />} />
        <Route path="/account" element={<Account />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/shop" element={<ProductListingPage />} />
        <Route path="/cart" element={<CheckOut />} />
        <Route path="/tracker" element={<Tracker />} />
      </Routes>
      <Footer />
      </WishlistProvider>
      </CartProvider>
      
    </>
  );
}

export default App;

// harvest - #9F581C
// mossy - #DDCCA1
