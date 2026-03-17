import React from 'react';
import { useNavigate } from 'react-router';
import { ChevronRight, TrendingUp, Zap, Shield, Truck } from 'lucide-react';
import { products, categories } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const featuredProducts = products.filter(p => p.tags?.includes('Best Seller') || p.tags?.includes('Trending')).slice(0, 8);
  const newArrivals = products.filter(p => p.tags?.includes('New Arrival')).slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-primary/10 via-accent/30 to-primary/10 py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-sm">
                  New Season Sale
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
                Shop Smart,
                <br />
                Live Better
              </h1>
              <p className="text-lg text-muted-foreground">
                Discover amazing products at unbeatable prices. Up to 50% off on selected items!
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="rounded-full"
                  onClick={() => navigate('/products')}
                >
                  Shop Now
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full"
                  onClick={() => navigate('/products?sort=trending')}
                >
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Trending
                </Button>
              </div>
            </div>
            <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden">
              <ImageWithFallback
                src="/images/banner.svg"
                alt="Shopping Banner"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-8 border-b border-border bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Truck className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Free Shipping</h3>
                <p className="text-sm text-muted-foreground">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Secure Payment</h3>
                <p className="text-sm text-muted-foreground">100% secure transactions</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Fast Delivery</h3>
                <p className="text-sm text-muted-foreground">2-3 business days</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground">Shop by Category</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((category) => (
              <Card
                key={category.id}
                className="p-6 text-center cursor-pointer hover:shadow-lg transition-all hover:scale-105 bg-white"
                onClick={() => navigate(`/products?category=${category.name}`)}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <div className="w-6 h-6 bg-primary rounded"></div>
                </div>
                <p className="text-sm font-medium text-foreground">{category.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Highlights */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground">Product Highlights</h2>
            <Button
              variant="ghost"
              onClick={() => navigate('/products')}
              className="rounded-full"
            >
              View All
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-primary to-blue-600">
        <div className="container mx-auto px-4">
          <div className="text-center text-white space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">Special Offer!</h2>
            <p className="text-lg md:text-xl opacity-90">
              Get up to 50% off on your first purchase
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="rounded-full"
              onClick={() => navigate('/products')}
            >
              Shop Now
            </Button>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-semibold text-foreground">New Arrivals</h2>
              <Button
                variant="ghost"
                onClick={() => navigate('/products?sort=newest')}
                className="rounded-full"
              >
                View All
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
