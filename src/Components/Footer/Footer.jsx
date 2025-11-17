import React from "react";
import playstore from "./playstore.png";
import appstore from "./appstore.png";
import fb from "./facebook_4494464.png";
import insta from "./instagram_4494468.png";
import wtsapp from "./whatsapp_4494470.png";
import logo from "../../assets/logo.jpg";
import Loader from "../Loader/Loader";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-[#4b1d06] via-[#a64b00] to-[#ffb84d] text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
              EverRuchi
            </h3>
            <p className="text-orange-100">
              Bringing you the authentic flavors of India — fresh, aromatic, and full of taste.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-orange-300">Quick Links</h4>
            <ul className="space-y-2 text-orange-100">
              <li className="hover:text-yellow-300 transition cursor-pointer">

                 <Link to="/about" className="hover:text-yellow-300 transition">
      About Us
    </Link>
              </li>
            {/* <li className="hover:text-yellow-300 transition cursor-pointer">
                <Link to="/products" className="hover:text-yellow-300 transition">
                Products
                </Link>
              </li> */}
              <li className="hover:text-yellow-300 transition cursor-pointer">
                 <Link to="/delivery" className="hover:text-yellow-300 transition">
                Delivery Info
                </Link>
              </li>
              <li className="hover:text-yellow-300 transition cursor-pointer">
                 <Link to="/contact" className="hover:text-yellow-300 transition">
                Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-orange-300">Contact</h4>
            <p className="text-orange-100">Email: hello@everruchi.com</p>
            <p className="text-orange-100">Phone: +91 98765 43210</p>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-orange-700 mt-8 pt-8 text-center text-orange-200">
          <p>&copy; 2025 EverRuchi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
