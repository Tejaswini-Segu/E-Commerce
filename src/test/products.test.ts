import { describe, it, expect } from 'vitest';
import { products, categories } from '../app/data/products';

describe('Products Data', () => {
  it('should have products array defined', () => {
    expect(products).toBeDefined();
    expect(Array.isArray(products)).toBe(true);
  });

  it('should have 16 products', () => {
    expect(products.length).toBe(16);
  });

  it('should have required fields in each product', () => {
    products.forEach((product) => {
      expect(product).toHaveProperty('id');
      expect(product).toHaveProperty('name');
      expect(product).toHaveProperty('price');
      expect(product).toHaveProperty('rating');
      expect(product).toHaveProperty('image');
      expect(product).toHaveProperty('description');
      expect(product).toHaveProperty('inStock');
    });
  });

  it('should have valid prices', () => {
    products.forEach((product) => {
      expect(product.price).toBeGreaterThan(0);
      if (product.originalPrice) {
        expect(product.originalPrice).toBeGreaterThanOrEqual(product.price);
      }
    });
  });

  it('should have valid ratings', () => {
    products.forEach((product) => {
      expect(product.rating).toBeGreaterThanOrEqual(0);
      expect(product.rating).toBeLessThanOrEqual(5);
    });
  });

  it('should have valid categories', () => {
    const validCategories = categories.map((cat) => cat.name);
    products.forEach((product) => {
      expect(validCategories).toContain(product.category);
    });
  });

  it('should have unique product IDs', () => {
    const ids = products.map((p) => p.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it('should have local image paths', () => {
    products.forEach((product) => {
      expect(product.image).toMatch(/^\/images\//);
    });
  });

  it('should filter products by category', () => {
    const electronics = products.filter((p) => p.category === 'Electronics');
    expect(electronics.length).toBeGreaterThan(0);
    electronics.forEach((product) => {
      expect(product.category).toBe('Electronics');
    });
  });

  it('should have featured products with tags', () => {
    const featured = products.filter((p) => p.tags && p.tags.length > 0);
    expect(featured.length).toBeGreaterThan(0);
  });
});
