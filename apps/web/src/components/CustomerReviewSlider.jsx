
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const reviews = [
  {
    name: 'Fahim Rahman',
    review: 'Super fast delivery and amazing product quality! Highly recommend MiniJoyShopBD.',
    rating: 5,
  },
  {
    name: 'Imon Hossain',
    review: 'Very professional ecommerce website and great service. Best gadget shop in BD.',
    rating: 5,
  },
  {
    name: 'Shuhag Ahmed',
    review: 'Best gadget shop in Bangladesh for RC toys and accessories. Excellent experience!',
    rating: 5,
  },
  {
    name: 'Maruf Islam',
    review: 'Loved the shopping experience and fast support. Will definitely order again.',
    rating: 5,
  },
];

const CustomerReviewSlider = () => {
  const [currentReview, setCurrentReview] = useState(0);

  const nextReview = useCallback(() => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  }, []);

  const prevReview = useCallback(() => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextReview, 5000);
    return () => clearInterval(interval);
  }, [nextReview]);

  return (
    <div className="py-16 bg-gradient-to-br from-orange-50 to-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
          What Our Customers Say
        </h2>
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentReview}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="glass-card rounded-3xl p-8 md:p-12 shadow-xl orange-glow"
            >
              <div className="flex justify-center mb-4">
                {[...Array(reviews[currentReview].rating)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-lg md:text-xl text-foreground text-center mb-6 leading-relaxed">
                "{reviews[currentReview].review}"
              </p>
              <p className="text-center font-bold text-primary text-lg">
                — {reviews[currentReview].name}
              </p>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prevReview}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 bg-background hover:bg-primary hover:text-primary-foreground rounded-full p-3 shadow-lg smooth-transition"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextReview}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 bg-background hover:bg-primary hover:text-primary-foreground rounded-full p-3 shadow-lg smooth-transition"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentReview(index)}
              className={`h-2 rounded-full smooth-transition ${
                index === currentReview ? 'w-8 bg-primary' : 'w-2 bg-border'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerReviewSlider;
