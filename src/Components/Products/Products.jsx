import React from "react";
import ProductCard from "./ProductCard";
import { ArrowUpRight } from "lucide-react";
import bgimage1 from "../../assets/bgDeco1.png";
import bgimage2 from "../../assets/bgDeco2.png";
import bgimage3 from "../../assets/bgDeco3.png";
import { Link } from "react-router-dom";
import Loader from "../Loader/Loader";

const Products = ({ products }) => {
  return (
    <div className="relative flex justify-center items-center w-full">
      {/* Background image at bottom right 
      <img
        src={bgimage1}
        alt="Decorative"
        className="absolute bottom-16 right-10 w-40 opacity-60 z-0 pointer-events-none"
      />
      <img
        src={bgimage2}
        alt="Decorative"
        className="absolute top-96 left-8 w-40 opacity-60 z-0 pointer-events-none "
      /> */}

      <div className="relative z-10 mb-16 w-[90%] flex flex-col">
        {/* <span className="flex flex-col">
          <p className="text-4xl font-semibold tracking-wider  ">
            Our Products
          </p>
          <p className=" pl-1">explore our products</p>
        </span> */}
        <div className="mt-8 mb-8 flex flex-wrap gap-10 w-full justify-center items-center">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      {/* <div className="flex justify-center items-center mt-4">
          <Link
            to="/shop"
            className="
                            py-2.5 px-8 rounded-2xl border-2 font-semibold
                            border-[#556B2F] text-[#556B2F]
                            flex flex-row gap-3 items-center 
                            transition-all duration-300 ease-in-out
                            hover:bg-orange-50 hover:shadow-lg
                            hover:scale-105
                            group
                            cursor-pointer
                        "
          >
            View All Organic
            <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div> */}
      </div>
    </div>
  );
};

export default Products;
