import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/hooks/useCart';
import { useToast } from '@/hooks/use-toast';

export function useAddToCart(product) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleAddToCart = useCallback(async (e, { variant, quantity } = {}) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (!variant && product.variants.length > 1) {
      navigate(`/product/${product.id}`);
      return;
    }

    const selectedVariant = variant || product.variants[0];
    const qty = quantity || 1;

    try {
      await addToCart(product, selectedVariant, qty, selectedVariant.inventory_quantity);
      toast({
        title: "Added to Cart! 🛒",
        description: `${product.title} has been added to your cart.`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  }, [product, addToCart, toast, navigate]);

  return handleAddToCart;
}
