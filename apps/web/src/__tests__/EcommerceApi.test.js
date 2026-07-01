import { describe, it, expect, vi, beforeEach } from 'vitest';
import { formatCurrency, getProducts, getProduct, getProductQuantities, getCategories, initializeCheckout } from '@/api/EcommerceApi';

describe('formatCurrency', () => {
  it('returns empty string when currencyInfo is null', () => {
    expect(formatCurrency(1000, null)).toBe('');
  });

  it('returns empty string when currencyInfo is undefined', () => {
    expect(formatCurrency(1000, undefined)).toBe('');
  });

  it('returns empty string when priceInCents is null', () => {
    expect(formatCurrency(null, { code: 'USD', symbol: '$' })).toBe('');
  });

  it('returns empty string when priceInCents is undefined', () => {
    expect(formatCurrency(undefined, { code: 'USD', symbol: '$' })).toBe('');
  });

  it('formats price using template when provided', () => {
    const currencyInfo = { code: 'USD', symbol: '$', template: '$1 USD' };
    expect(formatCurrency(1099, currencyInfo)).toBe('10.99 USD');
  });

  it('formats price using symbol when no template', () => {
    const currencyInfo = { code: 'USD', symbol: '$' };
    expect(formatCurrency(1099, currencyInfo)).toBe('$10.99');
  });

  it('formats price using code when no symbol or template', () => {
    const currencyInfo = { code: 'EUR' };
    expect(formatCurrency(500, currencyInfo)).toBe('EUR5.00');
  });

  it('falls back to euro sign when no code, symbol, or template', () => {
    expect(formatCurrency(250, {})).toBe('€2.50');
  });

  it('handles zero price', () => {
    const currencyInfo = { symbol: '$' };
    expect(formatCurrency(0, currencyInfo)).toBe('$0.00');
  });

  it('handles large prices', () => {
    const currencyInfo = { symbol: '$' };
    expect(formatCurrency(9999999, currencyInfo)).toBe('$99999.99');
  });
});

describe('getProducts', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches products and normalizes response', async () => {
    const mockProduct = {
      id: 'prod_1',
      title: 'Test Product',
      subtitle: null,
      ribbon_text: null,
      description: '<p>Desc</p>',
      thumbnail: 'https://img.test/1.jpg',
      purchasable: true,
      order: 1,
      site_product_selection: 'lowest_price_first',
      images: [{ url: 'https://img.test/1.jpg', order: 0, type: 'main' }],
      options: [],
      variants: [
        {
          id: 'var_1',
          title: 'Default',
          image_url: null,
          sku: 'SKU1',
          prices: [{ amount: 1999, sale_amount: null, currency_code: 'usd', currency: { code: 'USD', symbol: '$' } }],
          manage_inventory: false,
          weight: null,
          options: [],
          inventory_quantity: null,
        },
      ],
      product_collections: [{ product_id: 'prod_1', collection_id: 'col_1', order: 0 }],
      additional_info: [],
      type: { value: 'physical' },
      custom_fields: [],
      related_products: [],
      updated_at: '2024-01-01T00:00:00Z',
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ count: 1, offset: 0, limit: 10, products: [mockProduct] }),
    });

    const result = await getProducts({ limit: 10 });

    expect(result.count).toBe(1);
    expect(result.products).toHaveLength(1);
    expect(result.products[0].id).toBe('prod_1');
    expect(result.products[0].title).toBe('Test Product');
    expect(result.products[0].image).toBe('https://img.test/1.jpg');
    expect(result.products[0].variants[0].price_formatted).toBe('$19.99');
    expect(result.products[0].collections[0].collection_id).toBe('col_1');
  });

  it('builds query string with ids', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ count: 0, offset: 0, limit: 10, products: [] }),
    });

    await getProducts({ ids: ['id1', 'id2'] });

    const calledUrl = global.fetch.mock.calls[0][0];
    expect(calledUrl).toContain('ids%5B%5D=id1');
    expect(calledUrl).toContain('ids%5B%5D=id2');
  });

  it('builds query string with all params', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ count: 0, offset: 0, limit: 5, products: [] }),
    });

    await getProducts({ offset: '5', limit: '10', order: 'desc', sort_by: 'title', is_hidden: true, to_date: '2024-12-31' });

    const calledUrl = global.fetch.mock.calls[0][0];
    expect(calledUrl).toContain('offset=5');
    expect(calledUrl).toContain('limit=10');
    expect(calledUrl).toContain('order=DESC');
    expect(calledUrl).toContain('sort_by=title');
    expect(calledUrl).toContain('is_hidden=true');
    expect(calledUrl).toContain('to_date=2024-12-31');
  });

  it('calls with no query string when no params', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ count: 0, offset: 0, limit: 10, products: [] }),
    });

    await getProducts();

    const calledUrl = global.fetch.mock.calls[0][0];
    expect(calledUrl).not.toContain('?');
  });

  it('throws on non-ok response', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
    });

    await expect(getProducts()).rejects.toThrow('HTTP 500: Internal Server Error');
  });
});

describe('getProduct', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches and normalizes a single product', async () => {
    const mockProduct = {
      id: 'prod_1',
      title: 'Single Product',
      subtitle: 'Sub',
      ribbon_text: 'NEW',
      description: '<p>Desc</p>',
      thumbnail: 'https://img.test/1.jpg',
      status: 'active',
      purchasable: true,
      order: 1,
      site_product_selection: null,
      media: [{ url: 'https://img.test/1.jpg', order: 0, type: 'main' }],
      options: [{ id: 'opt_1', title: 'Size', values: [{ id: 'val_1', option_id: 'opt_1', variant_id: 'var_1', value: 'S' }] }],
      variants: [
        {
          id: 'var_1',
          title: 'Small',
          image_url: 'https://img.test/small.jpg',
          sku: 'SKU-S',
          prices: [{ amount: 2500, sale_amount: 2000, currency_code: 'eur', currency: { code: 'EUR', symbol: '€' } }],
          manage_inventory: true,
          weight: 500,
          options: [{ id: 'vo_1', option_id: 'opt_1', variant_id: 'var_1', value: 'S' }],
          inventory_quantity: 10,
        },
      ],
      product_collections: [],
      additional_info: [{ id: 'info_1', order: 1, title: 'Care', description: 'Machine wash' }],
      type: { value: 'physical' },
      custom_fields: [{ id: 'cf_1', title: 'Engraving', is_required: false }],
      related_products: [{ id: 'rp_1', section_title: 'Similar', related_type: 'similar', related_id: 'prod_2', position: 0 }],
      updated_at: '2024-01-01T00:00:00Z',
      created_at: '2023-06-01T00:00:00Z',
      deleted_at: null,
      metadata: { key: 'value' },
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ product: mockProduct }),
    });

    const result = await getProduct('prod_1');

    expect(result.id).toBe('prod_1');
    expect(result.title).toBe('Single Product');
    expect(result.subtitle).toBe('Sub');
    expect(result.ribbon_text).toBe('NEW');
    expect(result.status).toBe('active');
    expect(result.images).toHaveLength(1);
    expect(result.options).toHaveLength(1);
    expect(result.options[0].values).toHaveLength(1);
    expect(result.variants[0].sale_price_in_cents).toBe(2000);
    expect(result.variants[0].sale_price_formatted).toBe('€20.00');
    expect(result.variants[0].manage_inventory).toBe(true);
    expect(result.variants[0].inventory_quantity).toBe(10);
    expect(result.additional_info[0].title).toBe('Care');
    expect(result.custom_fields[0].title).toBe('Engraving');
    expect(result.related_products[0].related_type).toBe('similar');
    expect(result.metadata).toEqual({ key: 'value' });
  });

  it('appends field query param when provided', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({
        product: {
          id: 'p1', title: 'T', subtitle: null, ribbon_text: null, description: '',
          thumbnail: '', status: 'active', purchasable: true, order: 0,
          site_product_selection: null, media: [], options: [],
          variants: [{ id: 'v1', title: 'D', prices: [{ amount: 100, sale_amount: null, currency_code: 'eur', currency: { code: 'EUR', symbol: '€' } }], options: [] }],
          product_collections: [], additional_info: [], type: { value: '' },
          custom_fields: [], related_products: [], updated_at: '', created_at: '', deleted_at: null, metadata: {},
        },
      }),
    });

    await getProduct('p1', { field: 'sku' });
    const calledUrl = global.fetch.mock.calls[0][0];
    expect(calledUrl).toContain('field=sku');
  });

  it('throws on non-ok response', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
      statusText: 'Not Found',
    });

    await expect(getProduct('bad_id')).rejects.toThrow('HTTP 404: Not Found');
  });
});

describe('getProductQuantities', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches variant inventory data', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({
        variants: [
          { id: 'var_1', inventory_quantity: 5 },
          { id: 'var_2', inventory_quantity: 0 },
        ],
      }),
    });

    const result = await getProductQuantities({
      fields: 'inventory_quantity',
      product_ids: ['prod_1', 'prod_2'],
    });

    expect(result.variants).toHaveLength(2);
    expect(result.variants[0]).toEqual({ id: 'var_1', inventory_quantity: 5 });
    expect(result.variants[1]).toEqual({ id: 'var_2', inventory_quantity: 0 });

    const calledUrl = global.fetch.mock.calls[0][0];
    expect(calledUrl).toContain('fields=inventory_quantity');
    expect(calledUrl).toContain('product_ids%5B%5D=prod_1');
    expect(calledUrl).toContain('product_ids%5B%5D=prod_2');
  });

  it('handles empty variants array', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ variants: null }),
    });

    const result = await getProductQuantities({
      fields: 'inventory_quantity',
      product_ids: ['prod_1'],
    });

    expect(result.variants).toEqual([]);
  });

  it('throws on non-ok response', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 403,
      statusText: 'Forbidden',
    });

    await expect(
      getProductQuantities({ fields: 'inventory_quantity', product_ids: ['prod_1'] }),
    ).rejects.toThrow('HTTP 403: Forbidden');
  });
});

describe('getCategories', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches and normalizes categories', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({
        collections: [
          {
            id: 'col_1',
            title: 'Clothing',
            image_url: 'https://img.test/cat.jpg',
            store_id: 'store_1',
            created_at: '2024-01-01',
            updated_at: '2024-06-01',
            deleted_at: null,
            metadata: null,
          },
        ],
        count: 1,
      }),
    });

    const result = await getCategories();

    expect(result.count).toBe(1);
    expect(result.categories).toHaveLength(1);
    expect(result.categories[0].id).toBe('col_1');
    expect(result.categories[0].title).toBe('Clothing');
  });

  it('handles empty collections', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ collections: null, count: 0 }),
    });

    const result = await getCategories();
    expect(result.categories).toEqual([]);
    expect(result.count).toBe(0);
  });

  it('throws on non-ok response', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
    });

    await expect(getCategories()).rejects.toThrow('HTTP 500: Internal Server Error');
  });
});

describe('initializeCheckout', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('posts checkout and returns URL with language', async () => {
    const checkoutResponse = { url: 'https://checkout.example.com/session/123' };
    const settingsResponse = { store_owner: { language: 'FR' } };

    global.fetch = vi.fn()
      .mockImplementation((url) => {
        if (url.includes('/checkout')) {
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve(checkoutResponse),
          });
        }
        if (url.includes('/settings')) {
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve(settingsResponse),
          });
        }
        return Promise.reject(new Error('Unexpected URL'));
      });

    const result = await initializeCheckout({
      items: [{ variant_id: 'var_1', quantity: 2 }],
      successUrl: 'https://example.com/success',
      cancelUrl: 'https://example.com/cancel',
    });

    expect(result.url).toBe('https://checkout.example.com/session/123&lang=fr');
  });

  it('falls back to "en" when settings fetch fails', async () => {
    global.fetch = vi.fn()
      .mockImplementation((url) => {
        if (url.includes('/checkout')) {
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve({ url: 'https://checkout.example.com/session/456' }),
          });
        }
        if (url.includes('/settings')) {
          return Promise.reject(new Error('Network error'));
        }
        return Promise.reject(new Error('Unexpected URL'));
      });

    const result = await initializeCheckout({
      items: [{ variant_id: 'var_1', quantity: 1 }],
      successUrl: 'https://example.com/success',
      cancelUrl: 'https://example.com/cancel',
    });

    expect(result.url).toBe('https://checkout.example.com/session/456&lang=en');
  });

  it('throws on checkout non-ok response', async () => {
    global.fetch = vi.fn()
      .mockImplementation((url) => {
        if (url.includes('/checkout')) {
          return Promise.resolve({
            ok: false,
            status: 400,
            statusText: 'Bad Request',
          });
        }
        if (url.includes('/settings')) {
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve({ store_owner: { language: 'en' } }),
          });
        }
        return Promise.reject(new Error('Unexpected URL'));
      });

    await expect(
      initializeCheckout({
        items: [{ variant_id: 'var_1', quantity: 1 }],
        successUrl: 'https://example.com/success',
        cancelUrl: 'https://example.com/cancel',
      }),
    ).rejects.toThrow('HTTP 400: Bad Request');
  });

  it('sends correct request body with customer and locale', async () => {
    global.fetch = vi.fn()
      .mockImplementation((url) => {
        if (url.includes('/checkout')) {
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve({ url: 'https://checkout.example.com/session/789' }),
          });
        }
        if (url.includes('/settings')) {
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve({ store_owner: { language: 'en' } }),
          });
        }
        return Promise.reject(new Error('Unexpected URL'));
      });

    await initializeCheckout({
      items: [{ variant_id: 'var_1', quantity: 3 }],
      successUrl: 'https://example.com/success',
      cancelUrl: 'https://example.com/cancel',
      locale: 'es',
      customer: { external_id: 'user_1', email: 'test@example.com' },
    });

    const checkoutCall = global.fetch.mock.calls.find(([url]) => url.includes('/checkout'));
    const body = JSON.parse(checkoutCall[1].body);
    expect(body.items).toEqual([{ variant_id: 'var_1', quantity: 3 }]);
    expect(body.successUrl).toBe('https://example.com/success');
    expect(body.cancelUrl).toBe('https://example.com/cancel');
    expect(body.locale).toBe('es');
    expect(body.customer).toEqual({ external_id: 'user_1', email: 'test@example.com' });
    expect(body.timeZone).toBeDefined();
  });
});
