import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Home,
  Menu, X,
  Heart,
  ShoppingCart,
  Grid,
  Search,
  CircleUserRound,
  ChefHat,
} from "lucide-react";
import logo from "/logo.png";
import AuthModal from "../Auth/AuthModal";
import { useCart } from "../../context/CartContext"; // ✅ Import cart context

const content = [
  { name: "Home", link: "" },
  { name: "Cart", link: "cart" },
  { name: "Account", link: "account" },
];

const NavBar = () => {
  const scrollDown = () => {
    const scrollCal = window.innerHeight * 0.6;
    window.scrollBy({
      top: scrollCal,
      behavior: "smooth",
    });
  };

  const [lists, setLists] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState("login");
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const { cart } = useCart(); // ✅ Access cart from context

  const handleSearch = () => {
    if (query.trim() !== "") {
      navigate(`/shop?search=${query}`);
    } else {
      navigate("/shop");
    }
  };

  const displayList = () => {
    setLists(!lists);
  };

  return (
    <>
      <div className="w-full h-30 flex flex-col justify-start items-start z-50 p-0 m-0 fixed bg-[#fff3e6]/40 backdrop-blur-md border-b border-[#f3d6b2]/20 shadow-lg">
        {/* Top Strip */}
        {/* Top Strip */}
<div className="flex justify-between items-center px-4 py-2 bg-gradient-to-r from-[#9F581C] via-[#C46A1C] to-[#E49E4C] text-white text-lg w-full">
  {/* Left side with logo + tagline */}
  <div className="flex items-center space-x-3">
    <img
      src={logo}
      alt="MasalaMart Logo"
      className="w-6 h-6 rounded-full object-cover border border-white shadow-sm"
    />
    <h1 className="font-semibold tracking-wide">
      Spice Up Every Dish with <span className="font-bold">EverRuchi</span>
    </h1>
  </div>

  {/* Right side contact */}
  <h1 className="text-base md:text-lg font-medium whitespace-nowrap">
    ☎️ 91 - 999999999
  </h1>
</div>

        <div className="w-full md:w-full h-10 flex justify-between items-center md:px-24 mt-4">
          {/* Mobile Menu Toggle */}
         
<div className="p-3 m-1 md:hidden flex justify-center items-center -mt-1">
  <button
    onClick={displayList}
    className="rounded-full p-2 hover:bg-[#E49E4C]/30 transition duration-150 ease-in-out"
  >
    {lists ? (
      <X className="w-6 h-6 text-[#9F581C]" />
    ) : (
      <Menu className="w-6 h-6 text-[#9F581C]" />
    )}
  </button>
</div>


          {/* Desktop Layout: Left - Center - Right */}
          <div className="hidden md:flex w-full items-center md:justify-center">
            {/* LEFT: Home & Cart */}
            <div className="flex items-center space-x-6 text-[#9F581C]">
              {/* Home */}
              <div className="group relative p-3 cursor-pointer transition duration-150 ease-in-out hover:-translate-y-2 hover:text-[#C46A1C]">
                <Link to="/">
                  <Home size={22} />
                  <span className="absolute bottom-[-28px] left-1/2 -translate-x-1/2 text-sm font-medium px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
                    Home
                  </span>
                </Link>
              </div>
{/* Wishlist 
  <div className="group relative p-3 cursor-pointer transition duration-150 ease-in-out hover:-translate-y-2 hover:text-[#C46A1C]">
    <Link to="/wishlist">
      <Heart size={22} />
      <span className="absolute bottom-[-28px] left-1/2 -translate-x-1/2 text-sm font-medium px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
        Wishlist
      </span>
    </Link>
  </div> */}
              {/* Cart */}
              <div className="group relative p-3 cursor-pointer transition duration-150 ease-in-out hover:-translate-y-2 hover:text-[#C46A1C]">
                <Link to="/cart" className="relative">
                  <ShoppingCart size={22} />
                  {/* ✅ Dynamic Cart Count */}
                  {cart.length > 0 && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center rounded-full bg-[#9F581C] text-white text-xs font-medium">
                      {cart.length}
                    </span>
                  )}
                  <span className="absolute bottom-[-28px] left-1/2 -translate-x-1/2 text-sm font-medium opacity-0 group-hover:opacity-100 transition">
                    Cart
                  </span>
                </Link>
              </div>
            </div>

            {/* CENTER: Logo */}
            <div className="flex-1 flex justify-center">
              <Link to="/">
                <div className="flex items-center space-x-2">
                  <ChefHat className="w-8 h-8 text-[#9F581C]" />
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-[#9F581C] via-[#C46A1C] to-[#E49E4C] bg-clip-text text-transparent">
                    EverRuchi
                  </h1>
                </div>
              </Link>
            </div>

            {/* RIGHT: Account, Login & Sign Up */}
            <div className="flex items-center space-x-6 text-[#9F581C]">
              {/* Account */}
              <div className="group relative p-3 cursor-pointer transition duration-150 ease-in-out hover:-translate-y-2 hover:text-[#C46A1C]">
                <Link to="/account">
                  <CircleUserRound size={22} />
                  <span className="absolute bottom-[-28px] left-1/2 -translate-x-1/2 text-sm font-medium px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
                    Account
                  </span>
                </Link>
              </div>

              {/* Login & Sign Up buttons */}
              <div className="flex space-x-3">
                <div
                  onClick={() => {
                    setAuthTab("login");
                    setIsModalOpen(true);
                  }}
                  className="px-4 py-2 border-2 border-[#9F581C] text-[#9F581C] rounded-full text-sm hover:bg-[#9F581C] hover:text-white transition cursor-pointer"
                >
                  Login
                </div>
                <div
                  onClick={() => {
                    setAuthTab("signup");
                    setIsModalOpen(true);
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-[#9F581C] via-[#C46A1C] to-[#E49E4C] text-white rounded-full text-sm hover:opacity-90 transition cursor-pointer"
                >
                  Sign Up
                </div>
              </div>
            </div>
          </div>

         {/* Mobile: Just Logo (Adjusted Position) */}
<Link to="/" className="md:hidden -mt-4 mr-2">
  <div className="flex items-center space-x-2">
    <ChefHat className="w-8 h-8 text-[#9F581C]" />
    <h1 className="text-2xl font-bold bg-gradient-to-r from-[#9F581C] via-[#C46A1C] to-[#E49E4C] bg-clip-text text-transparent">
      EverRuchi
    </h1>
  </div>
</Link>

        </div>
      </div>

      {lists && (
  <div className="relative w-full h-[60vh] flex flex-col justify-center items-center backdrop-blur-sm bg-[#fff3e6]/90 md:hidden z-50 space-y-4">
    {content.map((item, index) => (
      <Link
        to={`/${item.link}`}
        key={index}
        onClick={() => setLists(false)} // Close menu after navigation
        className="py-3 m-1 px-20 text-md font-medium text-[#4B2E05] transform ease-in-out delay-150 tracking-[0.1rem] hover:tracking-[0.2rem] hover:text-[#9F581C]"
      >
        {item.name}
      </Link>
    ))}

    {/* Divider */}
    <div className="w-3/4 border-t border-[#E6D7B3] my-4"></div>

    {/* ✅ Login & Signup buttons for mobile */}
    <div className="flex flex-col space-y-3 w-3/4">
      <button
        onClick={() => {
          setAuthTab("login");
          setIsModalOpen(true);
          setLists(false);
        }}
        className="w-full px-4 py-2 border-2 border-[#9F581C] text-[#9F581C] rounded-full text-sm font-semibold hover:bg-[#9F581C] hover:text-white transition"
      >
        Login
      </button>

      <button
        onClick={() => {
          setAuthTab("signup");
          setIsModalOpen(true);
          setLists(false);
        }}
        className="w-full px-4 py-2 bg-gradient-to-r from-[#9F581C] via-[#C46A1C] to-[#E49E4C] text-white rounded-full text-sm font-semibold hover:opacity-90 transition"
      >
        Sign Up
      </button>
    </div>
  </div>
)}


      <AuthModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultTab={authTab}
      />
    </>
  );
};

export default NavBar;
