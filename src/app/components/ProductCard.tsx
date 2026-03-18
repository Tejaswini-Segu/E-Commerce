import React from 'react';
import { useNavigate } from 'react-router';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../data/products';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { useCart } from '../contexts/CartContext';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner';

/**
 * ProductCardProps interface
 * @property product - The product object to display
 */
interface ProductCardProps {
  product: Product;
}

/**
 * ProductCard Component
 * 
 * Displays a single product in a card layout with:
 * - Product image with loading fallback
 * - Rating and reviews
 * - Price with discount badge if applicable
 * - Tags/badges (New Arrival, Best Seller, etc.)
 * - Add to cart button
 * - Click to navigate to product detail page
 * 
 * Accessibility:
 * - Semantic card structure
 * - Star rating aria-labels
 * - Button with proper labels
 * - Image alt text
 * 
 * @component
 * @example
 * <ProductCard product={productItem} />
 */
export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  /**
   * Handle add to cart click.
   * - Prevents event propagation (so card click doesn't trigger navigation)
   * - Calls addToCart from context
   * - Shows success toast notification
   * 
   * @param e - React mouse event
   */
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  /**
   * Render star rating component.
   * Shows 5 stars with filled/empty based on rating.
   * Stars are rounded to nearest integer.
   * 
   * @param rating - Product rating (0-5)
   * @returns JSX star rating display
   */
  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'fill-gray-200 text-gray-200'
            }`}
            aria-hidden="true"
          />
        ))}
      </div>
    );
  };

  return (
    <Card
      className="group cursor-pointer overflow-hidden transition-all hover:shadow-lg border-border"
      onClick={() => navigate(`/product/${product.id}`)}
      role="article"
      aria-label={`Product: ${product.name}, $${product.price}`}
    >
      {/* Product Image Section */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
        />
        
        {/* Tag Badges (Top Left) */}
        {product.tags && product.tags.length > 0 && (
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.tags.map((tag, index) => (
              <Badge 
                key={index} 
                variant="default" 
                className="bg-primary/90 text-primary-foreground"
                aria-label={`${tag} badge`}
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
        
        {/* Discount Badge (Top Right) */}
        {product.originalPrice && (
          <Badge 
            className="absolute top-2 right-2 bg-destructive text-destructive-foreground"
            aria-label={`${Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off sale`}
          >
            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
          </Badge>
        )}
      </div>

      {/* Product Info Section */}
      <div className="p-4 space-y-3">
        
        {/* Category and Name */}
        <div>
          <p className="text-xs text-muted-foreground uppercase">{product.category}</p>
          <h3 className="font-medium text-foreground line-clamp-2 mt-1">
            {product.name}
          </h3>
        </div>

        {/* Rating Section */}
        <div className="flex items-center gap-2">
          {renderStars(Math.round(product.rating))}
          <span className="text-sm text-muted-foreground" aria-label={`${product.rating} stars, ${product.reviews} reviews`}>
            ({product.reviews})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-foreground">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>

        <Button
          onClick={handleAddToCart}
          className="w-full rounded-full"
          disabled={!product.inStock}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </Button>
      </div>
    </Card>
  );
};
