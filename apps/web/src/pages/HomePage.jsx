
import React from 'react';
import { Helmet } from 'react-helmet';
import BannerCarousel from '@/components/BannerCarousel.jsx';
import CategorySlider from '@/components/CategorySlider.jsx';
import PromotionalOffers from '@/components/PromotionalOffers.jsx';
import ProductsList from '@/components/ProductsList.jsx';
import CustomerReviewSlider from '@/components/CustomerReviewSlider.jsx';
import { CreditCard } from 'lucide-react';
import { TRUST_BADGES, PAYMENT_METHODS } from '@/lib/constants';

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
              {PAYMENT_METHODS.map((method) => (
                <div key={method.name} className={`bg-gradient-to-br ${method.gradient} rounded-2xl p-6 text-white text-center shadow-lg`}>
                  <CreditCard className="h-12 w-12 mx-auto mb-3" />
                  <h3 className="font-bold text-lg">{method.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-br from-orange-50 to-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-12 text-center">
              Why Choose Us
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {TRUST_BADGES.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div key={badge.title} className="text-center">
                    <div className="bg-primary/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-10 w-10 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{badge.title}</h3>
                    <p className="text-muted-foreground">{badge.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;
