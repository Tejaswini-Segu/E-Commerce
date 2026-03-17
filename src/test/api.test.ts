import { describe, it, expect } from 'vitest';
import { products as mockProducts, categories } from '../app/data/products';

describe('API Functionality Tests', () => {
  describe('Product Retrieval', () => {
    it('should get all products', () => {
      expect(mockProducts).toBeDefined();
      expect(mockProducts.length).toBeGreaterThan(0);
    });

    it('should get product by ID', () => {
      const productId = 1;
      const product = mockProducts.find((p) => p.id === productId);
      expect(product).toBeDefined();
      expect(product?.id).toBe(productId);
    });

    it('should filter products by category', () => {
      const category = 'Electronics';
      const filtered = mockProducts.filter((p) => p.category === category);
      expect(filtered.length).toBeGreaterThan(0);
      filtered.forEach((product) => {
        expect(product.category).toBe(category);
      });
    });

    it('should search products by name', () => {
      const searchTerm = 'Headphones';
      const results = mockProducts.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      expect(results.length).toBeGreaterThan(0);
    });

    it('should filter products by price range', () => {
      const minPrice = 50;
      const maxPrice = 150;
      const filtered = mockProducts.filter(
        (p) => p.price >= minPrice && p.price <= maxPrice
      );
      filtered.forEach((product) => {
        expect(product.price).toBeGreaterThanOrEqual(minPrice);
        expect(product.price).toBeLessThanOrEqual(maxPrice);
      });
    });

    it('should filter by rating', () => {
      const minRating = 4.5;
      const filtered = mockProducts.filter((p) => p.rating >= minRating);
      filtered.forEach((product) => {
        expect(product.rating).toBeGreaterThanOrEqual(minRating);
      });
    });

    it('should get featured products (Best Seller/Trending)', () => {
      const featured = mockProducts.filter(
        (p) => p.tags?.includes('Best Seller') || p.tags?.includes('Trending')
      );
      expect(featured.length).toBeGreaterThan(0);
    });

    it('should get in-stock products only', () => {
      const inStock = mockProducts.filter((p) => p.inStock);
      inStock.forEach((product) => {
        expect(product.inStock).toBe(true);
      });
    });

    it('should calculate discount percentage', () => {
      const productsWithDiscount = mockProducts.filter((p) => p.originalPrice);
      productsWithDiscount.forEach((product) => {
        if (product.originalPrice) {
          const discount = (
            ((product.originalPrice - product.price) / product.originalPrice) *
            100
          ).toFixed(0);
          expect(Number(discount)).toBeGreaterThan(0);
        }
      });
    });
  });

  describe('Category Management', () => {
    it('should have categories defined', () => {
      expect(categories.length).toBeGreaterThan(0);
    });

    it('should have required fields in each category', () => {
      categories.forEach((category) => {
        expect(category).toHaveProperty('id');
        expect(category).toHaveProperty('name');
        expect(category).toHaveProperty('icon');
      });
    });

    it('should have unique category IDs', () => {
      const ids = categories.map((c) => c.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });
  });

  describe('Data Validation', () => {
    it('should have all products with valid specifications', () => {
      mockProducts.forEach((product) => {
        expect(typeof product.specifications).toBe('object');
        expect(Object.keys(product.specifications).length).toBeGreaterThan(0);
      });
    });

    it('should have valid image paths for all products', () => {
      mockProducts.forEach((product) => {
        expect(product.image).toBeTruthy();
        expect(product.image.startsWith('/images/')).toBe(true);
      });
    });

    it('should have product descriptions', () => {
      mockProducts.forEach((product) => {
        expect(product.description).toBeTruthy();
        expect(product.description.length).toBeGreaterThan(10);
      });
    });
  });
});
