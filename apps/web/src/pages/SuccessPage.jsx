
import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const SuccessPage = () => {
  return (
    <>
      <Helmet>
        <title>Order Success - MiniJoyShopBD</title>
        <meta name="description" content="Your order has been placed successfully. Thank you for shopping with MiniJoyShopBD." />
      </Helmet>
      
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white flex items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full bg-background rounded-3xl shadow-2xl p-8 md:p-12 text-center orange-glow"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            <CheckCircle className="h-24 w-24 text-green-500 mx-auto mb-6" />
          </motion.div>
          
          <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Order Placed Successfully
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Thank you for shopping with MiniJoyShopBD! Your order has been confirmed and will be delivered soon.
          </p>
          
          <div className="space-y-4">
            <Link to="/">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg py-6">
                Continue Shopping
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            
            <p className="text-sm text-muted-foreground">
              You will receive a confirmation message shortly.
            </p>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default SuccessPage;
