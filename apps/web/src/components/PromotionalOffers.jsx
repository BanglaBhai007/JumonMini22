
import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Zap, Truck, Tag } from 'lucide-react';

const offers = [
  {
    title: 'EID OFFER',
    subtitle: 'Special discounts',
    icon: Gift,
    gradient: 'from-orange-400 to-red-500',
  },
  {
    title: 'HOT DEALS',
    subtitle: 'Limited time only',
    icon: Zap,
    gradient: 'from-yellow-400 to-orange-500',
  },
  {
    title: 'CASH ON DELIVERY',
    subtitle: 'Pay when you receive',
    icon: Truck,
    gradient: 'from-green-400 to-teal-500',
  },
  {
    title: 'BEST DISCOUNT',
    subtitle: 'Up to 50% off',
    icon: Tag,
    gradient: 'from-purple-400 to-pink-500',
  },
];

const PromotionalOffers = () => {
  return (
    <div className="py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {offers.map((offer, index) => {
            const Icon = offer.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`bg-gradient-to-br ${offer.gradient} rounded-2xl p-6 text-white shadow-lg cursor-pointer smooth-transition orange-glow`}
              >
                <Icon className="h-12 w-12 mb-3" />
                <h3 className="text-lg font-extrabold mb-1">{offer.title}</h3>
                <p className="text-sm opacity-90">{offer.subtitle}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PromotionalOffers;
