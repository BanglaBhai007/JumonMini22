import { CreditCard, Truck, Shield, Headphones } from 'lucide-react';

export const PLACEHOLDER_IMAGE = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzc0MTUxIi8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzlDQTNBRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pgo8L3N2Zz4K";

export const TRUST_BADGES = [
  { icon: Truck, title: 'Cash On Delivery', description: 'Pay when you receive your order' },
  { icon: Shield, title: 'Secure Payment', description: 'Your transactions are safe with us' },
  { icon: Headphones, title: 'Fast Support', description: '24/7 customer service available' },
  { icon: CreditCard, title: 'Trusted Store', description: 'Best ecommerce in Bangladesh' },
];

export const PAYMENT_METHODS = [
  { name: 'bKash', gradient: 'from-pink-500 to-purple-600' },
  { name: 'Nagad', gradient: 'from-orange-500 to-red-600' },
  { name: 'Credit Card', gradient: 'from-blue-500 to-cyan-600' },
  { name: 'Bank Transfer', gradient: 'from-green-500 to-teal-600' },
];
