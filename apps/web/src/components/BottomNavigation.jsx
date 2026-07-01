
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, Heart, MessageCircle, ShoppingCart, User } from 'lucide-react';
import { useCart } from '@/hooks/useCart';

const BottomNavigation = ({ onCartOpen }) => {
  const location = useLocation();
  const { cartItems } = useCart();
  
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: ShoppingBag, label: 'Shop', path: '/' },
    { icon: Heart, label: 'Wishlist', path: '/' },
    { icon: MessageCircle, label: 'Message', path: '/' },
    { icon: ShoppingCart, label: 'Cart', path: null, onClick: onCartOpen, badge: cartItemCount },
    { icon: User, label: 'Account', path: '/' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border shadow-lg z-40 md:hidden">
      <div className="flex justify-around items-center py-2">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = item.path === location.pathname;
          
          if (item.onClick) {
            return (
              <button
                key={index}
                onClick={item.onClick}
                className="flex flex-col items-center gap-1 px-3 py-2 smooth-transition relative"
              >
                <Icon className={`h-6 w-6 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                <span className={`text-xs font-medium ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                  {item.label}
                </span>
                {item.badge > 0 && (
                  <span className="absolute top-0 right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          }
          
          return (
            <Link
              key={index}
              to={item.path}
              className="flex flex-col items-center gap-1 px-3 py-2 smooth-transition"
            >
              <Icon className={`h-6 w-6 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
              <span className={`text-xs font-medium ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;
