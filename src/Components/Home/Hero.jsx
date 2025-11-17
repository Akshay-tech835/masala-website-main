import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import slide1 from "./slide1.jpg";
import slide2 from "./slide2.jpg";
import image1 from "./standard1.png";
import Categories from "../Categories/Categories";
import { Link } from "react-router-dom";
const Hero = () => {
  const settings = {
    dots: true, // show navigation dots
    infinite: true, // loop infinitely
    speed: 500, // transition speed
    slidesToShow: 1, // one slide at a time
    slidesToScroll: 1, // scroll one slide at a time
    autoplay: true, // auto slide
    autoplaySpeed: 3000, // 3 seconds
    arrows: true, // show prev/next arrows
    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: false, // hide arrows on mobile
        },
      },
    ],
  };

  return (
    // "w-[90%] mx-auto mt-6"
    <div className="h-[32rem] flex justify-center items-center pt-24 bg-gradient-primary">
      {/* <Slider {...settings}>
                
                <div>
                    <div className="h-64 sm:h-80 md:h-60 lg:h-[20rem] xl:h-[24rem] flex flex-col items-center justify-center bg-gray-100 rounded-lg px-4 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${slide1})` }}>
                        
                        <div className="text-center">
                            <h2 className="text-[#d4a662] text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2">Welcome to Our Store</h2>
                            <p className="text-[#d4a662] text-sm sm:text-base md:text-lg">Discover Amazing Products</p>
                        </div>
                    </div>
                </div>

                
                <div>
                    <div className="h-64 sm:h-80 md:h-60 lg:h-[20rem] xl:h-[24rem] bg-gradient-to-r from-[#c59b5c] to-[#d4a662] flex items-center justify-center text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold rounded-lg">
                        <div className="text-center px-4">
                            <h2 className="mb-2">Premium Quality</h2>
                            <p className="text-sm sm:text-base md:text-lg opacity-90">Experience Excellence</p>
                        </div>
                    </div>
                </div>

               
                <div>
                    <div className="h-64 sm:h-80 md:h-60 lg:h-[20rem] xl:h-[24rem] bg-gradient-to-r from-[#814716] to-[#925122] flex items-center justify-center text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold rounded-lg">
                        <div className="text-center px-4">
                            <h2 className="mb-2">Trusted Brand</h2>
                            <p className="text-sm sm:text-base md:text-lg opacity-90">Your Satisfaction Guaranteed</p>
                        </div>
                    </div>
                </div>
            </Slider>

          
            <style jsx>{`
                .slick-dots {
                    bottom: 20px;
                }
                
                .slick-dots li button:before {
                    color: white;
                    font-size: 12px;
                    opacity: 0.7;
                    text-shadow: 1px 1px 1px rgba(0,0,0,0.5);
                }
                
                .slick-dots li.slick-active button:before {
                    color: #c59b5c;
                    opacity: 1;
                }

                .slick-prev:before,
                .slick-next:before {
                    color: white;
                    font-size: 20px;
                    text-shadow: 1px 1px 1px rgba(0,0,0,0.5);
                }

                .slick-prev {
                    left: 15px;
                    z-index: 10;
                }

                .slick-next {
                    right: 15px;
                    z-index: 10;
                }

                @media (max-width: 768px) {
                    .slick-dots {
                        bottom: 10px;
                    }
                    
                    .slick-dots li button:before {
                        font-size: 10px;
                    }
                }
            `}</style> */}
      <div
        className="w-[80%] pt-3 flex justify-around items-center rounded-2xl"
        style={{ backgroundColor: "#f0f4f0" }}
      >
        <div className="flex flex-col gap-4">
          <h1 className="text-6xl font-semibold" style={{ color: "#2F4F2F" }}>
            Serving You The <br />
            Purest Flavours
          </h1>
          <span>
            <p style={{ color: "#556B2F" }}>
              Spice Up Your Food And Life With The
            </p>
            <p style={{ color: "#556B2F" }}>Magic Of Handpicked Goodness</p>
          </span>
          <Link to="/shop">
            <button
              className="w-[8rem] p-2 rounded-full text-white transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
              style={{ backgroundColor: "#556B2F" }}
            >
              Shop Now
            </button>
          </Link>
        </div>
        <div>
          <img src={image1} alt="image1" width={500} />
        </div>
      </div>
    </div>
  );
};

export default Hero;
