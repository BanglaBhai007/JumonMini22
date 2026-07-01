
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { name: 'White Mustang Shelby', image: 'https://horizons-cdn.hostinger.com/c5eff375-83b1-48f8-8920-2a0862a75bb2/8f896333d4b837dba4f3e7608df394b7.jpg' },
  { name: 'RC Drift Car Set', image: 'https://horizons-cdn.hostinger.com/c5eff375-83b1-48f8-8920-2a0862a75bb2/07024b77986f3746a7628d30b2ce4cf8.jpg' },
  { name: 'Black Drift Racing', image: 'https://horizons-cdn.hostinger.com/c5eff375-83b1-48f8-8920-2a0862a75bb2/0d9537c38178e9a7ca116dcb586f5777.jpg' },
  { name: 'Spray-painted RC Car', image: 'https://horizons-cdn.hostinger.com/c5eff375-83b1-48f8-8920-2a0862a75bb2/77fbf7da5c6893167d8d91bc676b0940.jpg' },
  { name: 'Black Lamborghini STO', image: 'https://horizons-cdn.hostinger.com/c5eff375-83b1-48f8-8920-2a0862a75bb2/819307ab76edb95674440177de638eaf.jpg' },
  { name: 'Silver & Blue Racer', image: 'https://horizons-cdn.hostinger.com/c5eff375-83b1-48f8-8920-2a0862a75bb2/64717744a319a18368335089295226f2.jpg' },
  { name: 'RC Car with LED', image: 'https://horizons-cdn.hostinger.com/c5eff375-83b1-48f8-8920-2a0862a75bb2/fe87b274dec7efb492c66429d7bd10a2.jpg' },
  { name: 'Vintage Car Model', image: 'https://horizons-cdn.hostinger.com/c5eff375-83b1-48f8-8920-2a0862a75bb2/f472c01fbf926d1c9dc132b2419e9469.jpg' },
  { name: 'RC Drift Models', image: 'https://horizons-cdn.hostinger.com/c5eff375-83b1-48f8-8920-2a0862a75bb2/bae02b39bd899e39cee25751d310f98d.jpg' },
];

const CategorySlider = () => {
  const scrollRef = useRef(null);

  return (
    <section className="bg-white py-6 md:py-8 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight">Categories</h2>
          <Link 
            to="/categories" 
            className="text-sm md:text-base font-semibold text-[#FF6B35] hover:text-[#e55b2b] transition-colors"
          >
            See more
          </Link>
        </div>

        {/* Scroll Container */}
        <div 
          ref={scrollRef}
          className="flex gap-4 md:gap-6 overflow-x-auto hide-scrollbar pb-2 snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {categories.map((category, index) => (
            <Link 
              key={index} 
              to={`/category/${encodeURIComponent(category.name.toLowerCase())}`}
              className="flex flex-col items-center gap-2 flex-shrink-0 snap-start group w-[85px] md:w-28"
            >
              {/* Image Container */}
              <div className="w-[85px] h-[85px] md:w-28 md:h-28 rounded-xl shadow-sm border border-gray-100 overflow-hidden group-hover:shadow-md transition-all duration-300 group-hover:-translate-y-1">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              
              {/* Category Name */}
              <span className="text-xs md:text-sm font-medium text-gray-900 text-center leading-tight w-full px-1 line-clamp-2">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySlider;
