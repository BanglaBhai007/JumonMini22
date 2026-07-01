
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    image: 'https://horizons-cdn.hostinger.com/c5eff375-83b1-48f8-8920-2a0862a75bb2/7d26a63bc401ed686a0ffb1df4cfdf7c.jpg',
    alt: 'Mini Joy Shop BD Promotional Banner',
  },
  {
    image: 'https://horizons-cdn.hostinger.com/c5eff375-83b1-48f8-8920-2a0862a75bb2/4f0299cb7b78675879a19f76aea208b2.jpg',
    alt: 'RC Mustang Models',
  }
];

const BannerCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 4500);
    return () => clearInterval(interval);
  }, [nextSlide]);

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      nextSlide();
    }
    if (touchStart - touchEnd < -75) {
      prevSlide();
    }
  };

  return (
    <div
      className="relative w-full h-[220px] sm:h-[320px] md:h-[420px] lg:h-[520px] overflow-hidden bg-orange-50 shadow-[0_8px_30px_rgba(255,107,53,0.15)]"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div className="relative w-full h-full">
            <img
              src={slides[currentSlide].image}
              alt={slides[currentSlide].alt}
              className="w-full h-full object-cover object-center"
            />
            {/* Soft orange glow overlay effect */}
            <div className="absolute inset-0 bg-orange-500/10 mix-blend-overlay pointer-events-none" />
            <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(255,107,53,0.1)] pointer-events-none" />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-orange-500 hover:text-orange-600 rounded-full p-2 md:p-3 shadow-[0_4px_15px_rgba(255,107,53,0.2)] transition-all duration-300 z-10 active:scale-95 opacity-0 md:opacity-100 md:group-hover:opacity-100"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-orange-500 hover:text-orange-600 rounded-full p-2 md:p-3 shadow-[0_4px_15px_rgba(255,107,53,0.2)] transition-all duration-300 z-10 active:scale-95 opacity-0 md:opacity-100 md:group-hover:opacity-100"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
      </button>

      {/* Animated Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2.5 z-10 bg-white/30 backdrop-blur-sm px-4 py-2 rounded-full shadow-[0_2px_10px_rgba(0,0,0,0.1)]">
        {slides.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'w-8 bg-orange-500 shadow-[0_0_8px_rgba(255,107,53,0.6)]' 
                : 'w-2.5 bg-white hover:bg-orange-200'
            }`}
            whileHover={{ scale: 1.1 }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default BannerCarousel;
