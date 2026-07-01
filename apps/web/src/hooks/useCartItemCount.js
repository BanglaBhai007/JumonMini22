import { useMemo } from 'react';
import { useCart } from '@/hooks/useCart';

export function useCartItemCount() {
  const { cartItems } = useCart();

  const cartItemCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  return cartItemCount;
}
