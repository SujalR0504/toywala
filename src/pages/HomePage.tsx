import { ArrowRight, Shield, Truck, Heart, Star, Instagram } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const { setCurrentPage, products, categories, addToCart, setSelectedProduct } = useApp();
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '919861112345';

  const bestSellers = products.filter(p => p.is_bestseller).slice(0, 4);
  const newArrivals = products.filter(p => p.is_new_arrival).slice(0, 4);

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Hello Toywala! I want to order products from your shop.');
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  const handleProductClick = (product: any) => {
    setSelectedProduct(product);
    setCurrentPage('product');
  };

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-[#FFD93D] to-[#FFA07A] py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-left space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-[#1F2937]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Fun Toys for Happy Kids
              </h1>
              <p className="text-xl text-[#1F2937] opacity-90" style={{ fontFamily: 'Inter, sans-serif' }}>
                Educational • Creative • Safe Toys
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => setCurrentPage('shop')}
                  className="bg-[#1F2937] text-white px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transform hover:scale-105 transition-all duration-300 flex items-center space-x-2 shadow-lg"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={handleWhatsApp}
                  className="bg-white text-[#1F2937] px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transform hover:scale-105 transition-all duration-300 shadow-lg border-2 border-[#1F2937]"
                >
                  Order on WhatsApp
                </button>
              </div>
            </div>
            <div className="hidden md:flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 bg-white rounded-full shadow-2xl flex items-center justify-center">
                  <img
                    src="https://images.pexels.com/photos/1319572/pexels-photo-1319572.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Happy kids with toys"
                    className="w-72 h-72 object-cover rounded-full"
                  />
                </div>
                <div className="absolute -top-4 -right-4 bg-[#FF6F61] text-white px-6 py-3 rounded-full font-bold shadow-lg animate-bounce">
                  <span className="text-sm">Safe & Fun!</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-[#1F2937]" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setCurrentPage('shop')}
                className="bg-gradient-to-br from-[#4DA8DA] to-[#5BC0DE] p-6 rounded-2xl hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-center group"
              >
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#FFD93D] transition-colors">
                  <span className="text-3xl">{getCategoryEmoji(category.slug)}</span>
                </div>
                <h3 className="text-white font-semibold text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {category.name}
                </h3>
              </button>
            ))}
          </div>
        </div>
      </section>

      {bestSellers.length > 0 && (
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-3xl font-bold text-[#1F2937]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Best Sellers
              </h2>
              <button
                onClick={() => setCurrentPage('shop')}
                className="text-[#4DA8DA] font-semibold hover:underline flex items-center space-x-2"
              >
                <span>View All</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bestSellers.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={() => addToCart(product)}
                  onClick={() => handleProductClick(product)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {newArrivals.length > 0 && (
        <section className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-3xl font-bold text-[#1F2937]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                New Arrivals
              </h2>
              <button
                onClick={() => setCurrentPage('shop')}
                className="text-[#4DA8DA] font-semibold hover:underline flex items-center space-x-2"
              >
                <span>View All</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {newArrivals.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={() => addToCart(product)}
                  onClick={() => handleProductClick(product)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 px-4 bg-gradient-to-r from-[#4DA8DA] to-[#5BC0DE]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
            <div className="flex flex-col items-center space-y-4">
              <div className="bg-white bg-opacity-20 p-6 rounded-full">
                <Shield className="w-12 h-12" />
              </div>
              <h3 className="text-xl font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>Safe for Kids</h3>
              <p className="text-sm opacity-90" style={{ fontFamily: 'Inter, sans-serif' }}>
                All products are tested and certified for child safety
              </p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <div className="bg-white bg-opacity-20 p-6 rounded-full">
                <Star className="w-12 h-12" />
              </div>
              <h3 className="text-xl font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>Quality Checked</h3>
              <p className="text-sm opacity-90" style={{ fontFamily: 'Inter, sans-serif' }}>
                Premium quality toys that last longer
              </p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <div className="bg-white bg-opacity-20 p-6 rounded-full">
                <Truck className="w-12 h-12" />
              </div>
              <h3 className="text-xl font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>Fast Delivery</h3>
              <p className="text-sm opacity-90" style={{ fontFamily: 'Inter, sans-serif' }}>
                Quick and reliable delivery to your doorstep
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Instagram className="w-8 h-8 text-[#FF6F61]" />
            <h2 className="text-3xl font-bold text-[#1F2937]" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Follow Us on Instagram
            </h2>
          </div>
          <p className="text-gray-600 mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
            @toywala.rkl - See our latest products and happy customers
          </p>
          <a
            href="https://instagram.com/toywala.rkl"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-[#FF6F61] to-[#FF8A80] text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Visit Our Instagram
          </a>
        </div>
      </section>
    </div>
  );
}

function getCategoryEmoji(slug: string): string {
  const emojiMap: { [key: string]: string } = {
    'educational-toys': '📚',
    'soft-toys': '🧸',
    'remote-control-toys': '🚗',
    'baby-toys': '🍼',
    'games-puzzles': '🧩'
  };
  return emojiMap[slug] || '🎮';
}
