import { getProductQuantities } from '@/api/EcommerceApi';

export async function fetchAndMergeInventory(products, productIds) {
  const quantitiesResponse = await getProductQuantities({
    fields: 'inventory_quantity',
    product_ids: productIds,
  });

  const variantQuantityMap = new Map();
  quantitiesResponse.variants.forEach(variant => {
    variantQuantityMap.set(variant.id, variant.inventory_quantity);
  });

  return products.map(product => ({
    ...product,
    variants: product.variants.map(variant => ({
      ...variant,
      inventory_quantity: variantQuantityMap.get(variant.id) ?? variant.inventory_quantity,
    })),
  }));
}
