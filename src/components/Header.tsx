import { ShoppingCart, Menu, X, Truck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useState } from 'react';

export default function Header() {
  const { setCurrentPage, cartCount } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', page: 'home' },
    { name: 'Shop', page: 'shop' },
    { name: 'About', page: 'about' },
    { name: 'Contact', page: 'contact' }
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => setCurrentPage('home')}
          >
            <Truck className="w-8 h-8 text-[#4DA8DA]" />
            <span className="text-2xl font-bold text-[#1F2937]" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Toy<span className="text-[#FFD93D]">wala</span>
            </span>
          </div>

          <nav className="hidden md:flex space-x-8">
            {navItems.map(item => (
              <button
                key={item.page}
                onClick={() => setCurrentPage(item.page)}
                className="text-[#1F2937] hover:text-[#4DA8DA] font-medium transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {item.name}
              </button>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setCurrentPage('cart')}
              className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ShoppingCart className="w-6 h-6 text-[#1F2937]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#FF6F61] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-[#1F2937]" />
              ) : (
                <Menu className="w-6 h-6 text-[#1F2937]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-3">
            {navItems.map(item => (
              <button
                key={item.page}
                onClick={() => {
                  setCurrentPage(item.page);
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-[#1F2937] hover:bg-[#FFD93D] hover:bg-opacity-20 rounded-lg transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
