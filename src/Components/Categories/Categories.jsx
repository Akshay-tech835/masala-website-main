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
const Categories = () => {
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

    const duplicatedCategories = [...categories, ...categories, ...categories];
    const loopedCategories = [...categories, ...categories, ...categories, ...categories, ...categories];
    return (
        <div
            className="flex items-center justify-center h-56 overflow-hidden relative"
            style={{ backgroundColor: "#f0f4f0" }}
        >
            {/* Scrolling wrapper */}
            <div className="flex gap-8 animate-marquee whitespace-nowrap">
                {/* Duplicate the categories twice for seamless loop */}
                {loopedCategories.map((category, idx) => (
                    <Link to="/shop" key={idx} className="flex-shrink-0">
                        <div className="flex flex-col items-center space-y-4 cursor-pointer hover:scale-110 transition-all duration-300 ease-in-out">
                            <div
                                className="rounded-full p-2 shadow-md w-24 h-24 overflow-hidden border-2 flex justify-center items-center"
                                style={{
                                    backgroundColor: "#8FBC8F",
                                    borderColor: "#556B2F",
                                }}
                            >
                                <img
                                    src={category.icon}
                                    alt={category.label}
                                    className="w-16 h-16 object-contain"
                                />
                            </div>
                            <h3
                                className="font-medium text-sm tracking-wide text-center"
                                style={{ color: "#2F4F2F" }}
                            >
                                {category.label}
                            </h3>
                        </div>
                    </Link>
                ))}
            </div>

            {/* <style>{`
                @keyframes slide {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-slide {
                    animation: slide 40s linear infinite;
                    display: flex;
                    width: max-content;
                }
            `}</style> */}
        </div>
    );
};

export default Categories;