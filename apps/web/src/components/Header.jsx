
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Search, ShoppingCart, X } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

const Header = ({ onCartOpen }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartItems } = useCart();
  
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const brandName = "MiniJoyShopBD".split('');

  const renderRetroLogoText = () => (
    <span className="font-bubble text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black flex tracking-wide py-1">
      {brandName.map((char, i) => {
        // Alternate between black fill with white 3D stroke and bright yellow/orange fill with black 3D stroke
        const isDark = i % 2 === 0;
        return (
          <span
            key={i}
            className={`relative inline-block transform hover:scale-110 hover:-translate-y-1 transition-all duration-300 ${
              isDark
                ? 'text-black [-webkit-text-stroke:1px_white] text-shadow-retro-alt'
                : 'text-[#FFD700] [-webkit-text-stroke:1px_black] text-shadow-retro'
            }`}
          >
            {char}
          </span>
        );
      })}
    </span>
  );

  return (
    <>
      <header 
        className="sticky top-0 z-40 transition-all duration-300 border-b border-orange-400 shadow-[0_4px_20px_rgba(255,107,53,0.3)]"
        style={{
          background: 'linear-gradient(90deg, hsl(var(--header-bg-start)) 0%, hsl(var(--header-bg-end)) 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center justify-between gap-3 md:gap-6">
            
            {/* LEFT SIDE: Hamburger & Logo */}
            <div className="flex items-center gap-2 md:gap-4 shrink-0">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white hover:bg-white/20 hover:text-white transition-all duration-300 rounded-lg p-1"
                aria-label="Toggle menu"
              >
                <Menu className="h-7 w-7 md:h-8 md:w-8 drop-shadow-md" />
              </Button>

              <Link to="/" className="flex items-center group">
                <div className="relative">
                  <div className="absolute inset-0 bg-white rounded-full blur-md opacity-40 group-hover:opacity-70 transition-opacity duration-300"></div>
                  <img
                    src="https://horizons-cdn.hostinger.com/c5eff375-83b1-48f8-8920-2a0862a75bb2/2d2740b2ded43407ca9e9610b792b3cb.jpg"
                    alt="MiniJoyShopBD Logo"
                    className="relative h-10 w-10 md:h-14 md:w-14 rounded-full object-cover shadow-[0_2px_10px_rgba(0,0,0,0.2)] border-2 border-white group-hover:scale-105 group-hover:rotate-6 transition-transform duration-300"
                  />
                </div>
              </Link>
            </div>

            {/* CENTER SIDE: Brand Name */}
            <div className="hidden sm:flex flex-1 justify-center shrink-0">
              <Link to="/" className="flex items-center px-2">
                {renderRetroLogoText()}
              </Link>
            </div>

            {/* RIGHT SIDE: Search & Cart */}
            <div className="flex items-center gap-3 md:gap-6 shrink-0 flex-1 sm:flex-none justify-end">
              <div className="relative flex items-center group w-full max-w-[140px] sm:max-w-[200px] md:max-w-[280px]">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full bg-transparent border-b-2 border-white/70 text-white placeholder:text-white/80 focus:outline-none focus:border-white py-1.5 md:py-2 pl-1 pr-8 text-sm md:text-base font-medium transition-all duration-300"
                />
                <Search className="absolute right-1 h-4 w-4 md:h-5 md:w-5 text-white drop-shadow-sm group-hover:scale-110 transition-transform duration-200" />
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={onCartOpen}
                className="relative text-white hover:bg-white/20 hover:text-white transition-all duration-300 rounded-full h-10 w-10 md:h-12 md:w-12 shrink-0"
              >
                <ShoppingCart className="h-6 w-6 md:h-7 md:w-7 drop-shadow-md" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-black text-white border-2 border-white text-xs font-bold rounded-full h-5 w-5 md:h-6 md:w-6 flex items-center justify-center shadow-lg transform scale-100 animate-in zoom-in duration-300">
                    {cartItemCount}
                  </span>
                )}
              </Button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 h-full w-[280px] bg-gradient-to-b from-[#FF6B35] to-[#FF8C00] shadow-2xl z-50 lg:hidden border-r border-orange-400"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/30">
                  <div className="scale-75 origin-left">
                    {renderRetroLogoText()}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsMenuOpen(false)}
                    className="text-white hover:bg-white/20 rounded-full"
                  >
                    <X className="h-6 w-6" />
                  </Button>
                </div>
                <nav className="space-y-3">
                  {['Home', 'Shop', 'New Arrivals', 'Hot Deals', 'Contact'].map((item) => (
                    <Link
                      key={item}
                      to="/"
                      className="block px-4 py-3 text-lg font-bold text-white hover:bg-white/20 hover:pl-6 rounded-xl transition-all duration-300 shadow-sm"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item}
                    </Link>
                  ))}
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
