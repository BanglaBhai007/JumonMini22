
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useProductPricing } from '@/hooks/useProductPricing';
import { useAddToCart } from '@/hooks/useAddToCart';
import { PLACEHOLDER_IMAGE } from '@/lib/constants';

const ProductCard = ({ product, index }) => {
  const { displayPrice, originalPrice, discountPercent } = useProductPricing(product);
  const handleAddToCart = useAddToCart(product);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group"
    >
      <Link to={`/product/${product.id}`}>
        <div className="bg-background rounded-2xl shadow-md hover:shadow-xl smooth-transition overflow-hidden border border-border hover:orange-glow-border">
          <div className="relative">
            <img
              src={product.image || PLACEHOLDER_IMAGE}
              alt={product.title}
              className="w-full h-56 object-cover group-hover:scale-105 smooth-transition"
            />
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              {discountPercent && (
                <span className="bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded-full">
                  -{discountPercent}%
                </span>
              )}
              <button className="bg-background/90 hover:bg-primary hover:text-primary-foreground rounded-full p-2 smooth-transition">
                <Heart className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="p-4">
            <h3 className="text-base font-bold text-foreground mb-2 line-clamp-2 leading-snug">
              {product.title}
            </h3>
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-xs text-muted-foreground ml-1">(4.8)</span>
            </div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-xl font-extrabold text-primary">{displayPrice}</span>
              {originalPrice && (
                <span className="text-sm text-muted-foreground line-through">{originalPrice}</span>
              )}
            </div>
            <Button
              onClick={handleAddToCart}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add to Cart
            </Button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
