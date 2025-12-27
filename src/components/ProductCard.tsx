import { ShoppingCart, Star } from 'lucide-react';
import type { Product } from '../lib/types';

interface ProductCardProps {
  product: Product;
  onAddToCart: () => void;
  onClick: () => void;
}

export default function ProductCard({ product, onAddToCart, onClick }: ProductCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer">
      <div className="relative overflow-hidden" onClick={onClick}>
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {product.is_bestseller && (
          <div className="absolute top-3 left-3 bg-[#FF6F61] text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
            <Star className="w-3 h-3 fill-current" />
            <span>Bestseller</span>
          </div>
        )}
        {product.is_new_arrival && (
          <div className="absolute top-3 right-3 bg-[#4DA8DA] text-white px-3 py-1 rounded-full text-xs font-bold">
            New
          </div>
        )}
      </div>

      <div className="p-4" onClick={onClick}>
        <h3 className="font-bold text-lg text-[#1F2937] mb-2 line-clamp-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
          {product.name}
        </h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2" style={{ fontFamily: 'Inter, sans-serif' }}>
          {product.description}
        </p>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {product.age_group}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-[#1F2937]" style={{ fontFamily: 'Poppins, sans-serif' }}>
            ₹{product.price}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart();
            }}
            className="bg-[#FFD93D] hover:bg-[#FFC107] text-[#1F2937] p-3 rounded-full transform hover:scale-110 transition-all duration-300 shadow-md"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
