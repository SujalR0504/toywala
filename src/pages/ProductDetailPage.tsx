import { ArrowLeft, ShoppingCart, MessageCircle, Shield, Star, Baby } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useMemo } from 'react';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { selectedProduct, setCurrentPage, addToCart, products, setSelectedProduct } = useApp();
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '919861112345';

  const relatedProducts = useMemo(() => {
    if (!selectedProduct) return [];
    return products
      .filter(p => p.category_id === selectedProduct.category_id && p.id !== selectedProduct.id)
      .slice(0, 4);
  }, [selectedProduct, products]);

  if (!selectedProduct) {
    setCurrentPage('home');
    return null;
  }

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hello Toywala! I want to order the following product:\n\nProduct: ${selectedProduct.name}\nPrice: ₹${selectedProduct.price}\n\nPlease confirm availability.`
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  const handleAddToCart = () => {
    addToCart(selectedProduct);
  };

  const handleRelatedProductClick = (product: any) => {
    setSelectedProduct(product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <button
          onClick={() => setCurrentPage('shop')}
          className="flex items-center space-x-2 text-[#4DA8DA] hover:text-[#3A8AC0] mb-6 font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Shop</span>
        </button>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-12">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            <div className="space-y-4">
              <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-100">
                <img
                  src={selectedProduct.image_url}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
                {selectedProduct.is_bestseller && (
                  <div className="absolute top-4 left-4 bg-[#FF6F61] text-white px-4 py-2 rounded-full text-sm font-bold flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-current" />
                    <span>Bestseller</span>
                  </div>
                )}
                {selectedProduct.is_new_arrival && (
                  <div className="absolute top-4 right-4 bg-[#4DA8DA] text-white px-4 py-2 rounded-full text-sm font-bold">
                    New Arrival
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-[#1F2937] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {selectedProduct.name}
                </h1>
                <div className="flex items-baseline space-x-4 mb-6">
                  <span className="text-4xl font-bold text-[#1F2937]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    ₹{selectedProduct.price}
                  </span>
                  <span className="text-sm text-gray-500">(Inclusive of all taxes)</span>
                </div>
              </div>

              <div className="border-t border-b py-6 space-y-4">
                <div className="flex items-center space-x-3">
                  <Baby className="w-5 h-5 text-[#4DA8DA]" />
                  <div>
                    <p className="text-sm text-gray-600">Recommended Age</p>
                    <p className="font-semibold text-[#1F2937]">{selectedProduct.age_group}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-[#4DA8DA]" />
                  <div>
                    <p className="text-sm text-gray-600">Safety Information</p>
                    <p className="font-semibold text-[#1F2937]">{selectedProduct.material_safety}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg text-[#1F2937] mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Product Description
                </h3>
                <p className="text-gray-700 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {selectedProduct.description}
                </p>
              </div>

              <div className="space-y-3 pt-4">
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-[#FFD93D] hover:bg-[#FFC107] text-[#1F2937] py-4 rounded-full font-bold text-lg flex items-center justify-center space-x-2 transform hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  <ShoppingCart className="w-6 h-6" />
                  <span>Add to Cart</span>
                </button>

                <button
                  onClick={handleWhatsAppOrder}
                  className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white py-4 rounded-full font-bold text-lg flex items-center justify-center space-x-2 transform hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  <MessageCircle className="w-6 h-6" />
                  <span>Order on WhatsApp</span>
                </button>
              </div>

              <div className="bg-[#4DA8DA] bg-opacity-10 rounded-xl p-4 space-y-2">
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-[#4DA8DA]" />
                  <span className="text-sm font-medium text-[#1F2937]">100% Safe & Certified</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-[#4DA8DA]" />
                  <span className="text-sm font-medium text-[#1F2937]">Quality Guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-[#1F2937] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={() => addToCart(product)}
                  onClick={() => handleRelatedProductClick(product)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
