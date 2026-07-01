
import React from 'react';
import { Helmet } from 'react-helmet';
import BannerCarousel from '@/components/BannerCarousel.jsx';
import CategorySlider from '@/components/CategorySlider.jsx';
import PromotionalOffers from '@/components/PromotionalOffers.jsx';
import ProductsList from '@/components/ProductsList.jsx';
import CustomerReviewSlider from '@/components/CustomerReviewSlider.jsx';
import { CreditCard, Truck, Shield, Headphones } from 'lucide-react';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>MiniJoyShopBD - Trusted Gadget & RC Shop in Bangladesh</title>
        <meta name="description" content="Shop the best RC drones, gaming accessories, smart watches, and gadgets in Bangladesh. Cash on delivery, fast shipping, and trusted service." />
      </Helmet>

      <div className="min-h-screen bg-background pb-20 md:pb-0">
        <BannerCarousel />
        
        <CategorySlider />
        
        <PromotionalOffers />

        <section className="py-12 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-8 text-center">
              New Arrivals
            </h2>
            <ProductsList />
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-8 text-center">
              Hot Packs
            </h2>
            <ProductsList />
          </div>
        </section>

        <section className="py-12 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-8 text-center">
              Trending Products
            </h2>
            <ProductsList />
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-8 text-center">
              Best Sellers
            </h2>
            <ProductsList />
          </div>
        </section>

        <CustomerReviewSlider />

        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-12 text-center">
              Payment Methods
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl p-6 text-white text-center shadow-lg">
                <CreditCard className="h-12 w-12 mx-auto mb-3" />
                <h3 className="font-bold text-lg">bKash</h3>
              </div>
              <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-6 text-white text-center shadow-lg">
                <CreditCard className="h-12 w-12 mx-auto mb-3" />
                <h3 className="font-bold text-lg">Nagad</h3>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-6 text-white text-center shadow-lg">
                <CreditCard className="h-12 w-12 mx-auto mb-3" />
                <h3 className="font-bold text-lg">Credit Card</h3>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl p-6 text-white text-center shadow-lg">
                <CreditCard className="h-12 w-12 mx-auto mb-3" />
                <h3 className="font-bold text-lg">Bank Transfer</h3>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-br from-orange-50 to-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-12 text-center">
              Why Choose Us
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-primary/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <Truck className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Cash On Delivery</h3>
                <p className="text-muted-foreground">Pay when you receive your order</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Secure Payment</h3>
                <p className="text-muted-foreground">Your transactions are safe with us</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <Headphones className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Fast Support</h3>
                <p className="text-muted-foreground">24/7 customer service available</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Trusted Store</h3>
                <p className="text-muted-foreground">Best ecommerce in Bangladesh</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;
