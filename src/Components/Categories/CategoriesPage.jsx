import React from 'react';
import millets from './millets.png';
import dryfruites from './dryFt.png';
import flore from './flore.png';
import cookie from './cooki.png';
import oil from './honeyandoil.png';
import spices from './spices.png';
import staple from './staple1.png';
import Beverages from './bevarages.png';
import { Link } from 'react-router-dom';
const CategoriesPage = () => {
    const categories = [
        { icon: millets, label: 'Millets' },
        { icon: staple, label: 'Staples' },
        { icon: flore, label: 'Flours & Rava' },
        { icon: spices, label: 'Spices' },
        { icon: oil, label: 'Oil & Ghee' },
        { icon: dryfruites, label: 'Dry Fruites & Seeds' },
        { icon: cookie, label: 'Ready To Eat' },
        { icon: Beverages, label: 'Beverages' },
    ];

    return (
        <div className="from-[#e8f5e8] to-[#d4edd4] py-16 px-6 text-[#2F4F2F] relative overflow-hidden">
            {/* Heading + Description */}
            <div className="text-center mb-12 relative z-1 mt-9">
                <h2 className="text-4xl font-bold tracking-wide">Shop by Categories</h2>
                <p className="mt-3 text-sm opacity-80 max-w-2xl mx-auto">
                    Discover nature’s best — fresh, pure, and wholesome products from our carefully curated categories.
                </p>
            </div>

            {/* Background Watermark behind categories */}
            <div className="absolute inset-0 flex justify-center items-center pointer-events-none select-none translate-y-[30px]">
                <span className="text-[#2F4F2F] opacity-10 text-[10rem] font-extrabold tracking-widest whitespace-nowrap">
                    Fresh On
                </span>
            </div>


            {/* Categories Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 max-w-6xl mx-auto relative z-10">
                {categories.map((category, idx) => (
                    <Link to='/shop'
                        key={idx}
                        className="flex flex-col items-center space-y-4 cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out"
                    >
                        <div div className="relative group rounded-full w-32 h-32 overflow-hidden border-2 border-[#556B2F] flex justify-center items-center shadow-md bg-[#f8f0dd]" >

                            {/* Radial fill background */}
                            < div className="absolute inset-0 bg-[#556B2F] rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 origin-center" />

                            {/* Icon */}
                            < img
                                src={category.icon}
                                alt={category.label}
                                className="relative z-10 w-20 h-20 object-contain transition-transform duration-500 group-hover:scale-110"
                            />
                        </div>
                        <h3 className="font-bold text-base tracking-wide text-center">
                            {category.label}
                        </h3>
                    </Link>
                ))
                }
            </div >

        </div >
    );
};

export default CategoriesPage;
