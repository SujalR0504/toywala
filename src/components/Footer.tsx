import { Instagram, Phone, MapPin, Heart } from 'lucide-react';

export default function Footer() {
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '919861112345';

  return (
    <footer className="bg-[#1F2937] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Toy<span className="text-[#FFD93D]">wala</span>
            </h3>
            <p className="text-gray-300 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
              Bringing joy and learning together with safe, quality toys for kids.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-[#FFD93D] transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-[#FFD93D] transition-colors">Shop</a></li>
              <li><a href="#" className="hover:text-[#FFD93D] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#FFD93D] transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>Our Values</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-center space-x-2">
                <Heart className="w-4 h-4 text-[#FF6F61]" />
                <span>Quality Products</span>
              </li>
              <li className="flex items-center space-x-2">
                <Heart className="w-4 h-4 text-[#FF6F61]" />
                <span>Child Safety</span>
              </li>
              <li className="flex items-center space-x-2">
                <Heart className="w-4 h-4 text-[#FF6F61]" />
                <span>Customer Happiness</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#4DA8DA]" />
                <a href={`tel:+${whatsappNumber}`} className="hover:text-[#FFD93D] transition-colors">
                  +91 {whatsappNumber.slice(2)}
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Instagram className="w-4 h-4 text-[#FF6F61]" />
                <a
                  href="https://instagram.com/toywala.rkl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFD93D] transition-colors"
                >
                  @toywala.rkl
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-[#4DA8DA]" />
                <span>Rourkela, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p style={{ fontFamily: 'Inter, sans-serif' }}>
            © {new Date().getFullYear()} Toywala. All rights reserved. Made with <Heart className="inline w-4 h-4 text-[#FF6F61]" /> for happy kids.
          </p>
        </div>
      </div>
    </footer>
  );
}
