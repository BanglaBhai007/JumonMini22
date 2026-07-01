import { useMemo } from 'react';

export function useProductPricing(product) {
  const displayVariant = useMemo(() => product.variants[0], [product]);

  const hasSale = useMemo(
    () => displayVariant && displayVariant.sale_price_in_cents !== null,
    [displayVariant]
  );

  const displayPrice = useMemo(
    () => hasSale ? displayVariant.sale_price_formatted : displayVariant.price_formatted,
    [displayVariant, hasSale]
  );

  const originalPrice = useMemo(
    () => hasSale ? displayVariant.price_formatted : null,
    [displayVariant, hasSale]
  );

  const discountPercent = useMemo(() => {
    if (!hasSale) return null;
    const original = displayVariant.price_in_cents;
    const sale = displayVariant.sale_price_in_cents;
    return Math.round(((original - sale) / original) * 100);
  }, [hasSale, displayVariant]);

  return { displayVariant, hasSale, displayPrice, originalPrice, discountPercent };
}
