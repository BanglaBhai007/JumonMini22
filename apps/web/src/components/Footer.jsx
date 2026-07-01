
import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Facebook, CreditCard, Truck, Shield, Headphones } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4 text-primary">About Us</h3>
            <p className="text-sm text-gray-300 leading-relaxed mb-4">
              MiniJoyShopBD — Trusted Gadget & RC Shop in Bangladesh. Your one-stop destination for quality gadgets and RC toys.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary hover:bg-primary/90 rounded-full p-2 smooth-transition"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/8801341694401"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 rounded-full p-2 smooth-transition"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-primary">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-gray-300 hover:text-primary smooth-transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/" className="text-gray-300 hover:text-primary smooth-transition">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/" className="text-gray-300 hover:text-primary smooth-transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/" className="text-gray-300 hover:text-primary smooth-transition">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-primary">Contact Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-gray-300">+880 1341 694401</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-primary" />
                <span className="text-gray-300">WhatsApp Support</span>
              </div>
              <div className="flex items-center gap-2">
                <Facebook className="h-4 w-4 text-primary" />
                <span className="text-gray-300">Facebook Page</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-primary">Payment Methods</h3>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-white/10 rounded-lg p-2 text-center text-xs font-semibold">
                bKash
              </div>
              <div className="bg-white/10 rounded-lg p-2 text-center text-xs font-semibold">
                Nagad
              </div>
              <div className="bg-white/10 rounded-lg p-2 text-center text-xs font-semibold">
                Card
              </div>
              <div className="bg-white/10 rounded-lg p-2 text-center text-xs font-semibold">
                Bank
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="flex flex-col items-center text-center">
              <Truck className="h-8 w-8 text-primary mb-2" />
              <span className="text-sm font-semibold">Cash On Delivery</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <Shield className="h-8 w-8 text-primary mb-2" />
              <span className="text-sm font-semibold">Secure Payment</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <Headphones className="h-8 w-8 text-primary mb-2" />
              <span className="text-sm font-semibold">Fast Support</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <CreditCard className="h-8 w-8 text-primary mb-2" />
              <span className="text-sm font-semibold">Trusted Store</span>
            </div>
          </div>
        </div>

        <div className="text-center text-sm text-gray-400 pt-6 border-t border-gray-700">
          <p>&copy; 2026 MiniJoyShopBD. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
