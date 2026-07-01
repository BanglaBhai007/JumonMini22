import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import React from 'react';
import { CartProvider, useCart } from '@/hooks/useCart';

const wrapper = ({ children }) => <CartProvider>{children}</CartProvider>;

const mockVariant = (overrides = {}) => ({
  id: 'var_1',
  title: 'Default',
  price_in_cents: 1999,
  sale_price_in_cents: null,
  price_formatted: '$19.99',
  sale_price_formatted: '',
  manage_inventory: false,
  inventory_quantity: null,
  currency_info: { code: 'USD', symbol: '$' },
  ...overrides,
});

const mockProduct = (overrides = {}) => ({
  id: 'prod_1',
  title: 'Test Product',
  image: 'https://img.test/1.jpg',
  ...overrides,
});

describe('useCart', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('starts with empty cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    expect(result.current.cartItems).toEqual([]);
  });

  it('adds item to cart', async () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    const product = mockProduct();
    const variant = mockVariant();

    await act(async () => {
      await result.current.addToCart(product, variant, 1, null);
    });

    expect(result.current.cartItems).toHaveLength(1);
    expect(result.current.cartItems[0].product.id).toBe('prod_1');
    expect(result.current.cartItems[0].variant.id).toBe('var_1');
    expect(result.current.cartItems[0].quantity).toBe(1);
  });

  it('increments quantity for existing variant', async () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    const product = mockProduct();
    const variant = mockVariant();

    await act(async () => {
      await result.current.addToCart(product, variant, 1, null);
    });

    await act(async () => {
      await result.current.addToCart(product, variant, 2, null);
    });

    expect(result.current.cartItems).toHaveLength(1);
    expect(result.current.cartItems[0].quantity).toBe(3);
  });

  it('adds different variants as separate items', async () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    const product = mockProduct();
    const variant1 = mockVariant({ id: 'var_1' });
    const variant2 = mockVariant({ id: 'var_2', title: 'Large' });

    await act(async () => {
      await result.current.addToCart(product, variant1, 1, null);
    });

    await act(async () => {
      await result.current.addToCart(product, variant2, 1, null);
    });

    expect(result.current.cartItems).toHaveLength(2);
  });

  it('rejects when inventory is insufficient', async () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    const product = mockProduct();
    const variant = mockVariant({ manage_inventory: true, inventory_quantity: 2 });

    await expect(
      act(async () => {
        await result.current.addToCart(product, variant, 5, 2);
      }),
    ).rejects.toThrow('Not enough stock');
  });

  it('rejects when adding more than available across multiple adds', async () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    const product = mockProduct();
    const variant = mockVariant({ manage_inventory: true, inventory_quantity: 3 });

    await act(async () => {
      await result.current.addToCart(product, variant, 2, 3);
    });

    await expect(
      act(async () => {
        await result.current.addToCart(product, variant, 2, 3);
      }),
    ).rejects.toThrow('Not enough stock');
  });

  it('removes item from cart', async () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    const product = mockProduct();
    const variant = mockVariant();

    await act(async () => {
      await result.current.addToCart(product, variant, 1, null);
    });

    act(() => {
      result.current.removeFromCart('var_1');
    });

    expect(result.current.cartItems).toEqual([]);
  });

  it('updates item quantity', async () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    const product = mockProduct();
    const variant = mockVariant();

    await act(async () => {
      await result.current.addToCart(product, variant, 1, null);
    });

    act(() => {
      result.current.updateQuantity('var_1', 5);
    });

    expect(result.current.cartItems[0].quantity).toBe(5);
  });

  it('clears entire cart', async () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    const product = mockProduct();

    await act(async () => {
      await result.current.addToCart(product, mockVariant({ id: 'v1' }), 1, null);
    });
    await act(async () => {
      await result.current.addToCart(product, mockVariant({ id: 'v2' }), 2, null);
    });

    act(() => {
      result.current.clearCart();
    });

    expect(result.current.cartItems).toEqual([]);
  });

  it('calculates cart total using sale prices when available', async () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    const product = mockProduct();
    const variant = mockVariant({
      price_in_cents: 2000,
      sale_price_in_cents: 1500,
      currency_info: { code: 'USD', symbol: '$' },
    });

    await act(async () => {
      await result.current.addToCart(product, variant, 2, null);
    });

    // sale_price 1500 * 2 = 3000 cents = $30.00
    expect(result.current.getCartTotal()).toBe('$30.00');
  });

  it('calculates cart total using regular prices when no sale', async () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    const product = mockProduct();
    const variant = mockVariant({
      price_in_cents: 1000,
      sale_price_in_cents: null,
      currency_info: { code: 'USD', symbol: '$' },
    });

    await act(async () => {
      await result.current.addToCart(product, variant, 3, null);
    });

    // 1000 * 3 = 3000 cents = $30.00
    expect(result.current.getCartTotal()).toBe('$30.00');
  });

  it('persists cart to localStorage', async () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    const product = mockProduct();
    const variant = mockVariant();

    await act(async () => {
      await result.current.addToCart(product, variant, 1, null);
    });

    const stored = JSON.parse(localStorage.getItem('e-commerce-cart'));
    expect(stored).toHaveLength(1);
    expect(stored[0].variant.id).toBe('var_1');
  });

  it('loads cart from localStorage on mount', async () => {
    const existingCart = [
      {
        product: mockProduct(),
        variant: mockVariant(),
        quantity: 2,
      },
    ];
    localStorage.setItem('e-commerce-cart', JSON.stringify(existingCart));

    const { result } = renderHook(() => useCart(), { wrapper });

    expect(result.current.cartItems).toHaveLength(1);
    expect(result.current.cartItems[0].quantity).toBe(2);
  });

  it('handles corrupted localStorage gracefully', () => {
    localStorage.setItem('e-commerce-cart', 'not-valid-json');

    const { result } = renderHook(() => useCart(), { wrapper });
    expect(result.current.cartItems).toEqual([]);
  });
});
