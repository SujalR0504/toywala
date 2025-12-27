import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useState } from 'react';
import CheckoutModal from '../components/CheckoutModal';

export default function CartPage() {
  const { setCurrentPage, cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useApp();
  const [showCheckout, setShowCheckout] = useState(false);
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '919861112345';

  const handleWhatsAppCheckout = () => {
    let message = 'Hello Toywala! I want to order the following products:\n\n';
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.product.name}\n   Quantity: ${item.quantity}\n   Price: ₹${item.product.price} × ${item.quantity} = ₹${item.product.price * item.quantity}\n\n`;
    });
    message += `Total Amount: ₹${cartTotal}`;

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-6 p-8">
          <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto" />
          <h2 className="text-3xl font-bold text-[#1F2937]" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Your Cart is Empty
          </h2>
          <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
            Add some amazing toys to get started!
          </p>
          <button
            onClick={() => setCurrentPage('shop')}
            className="bg-[#FFD93D] hover:bg-[#FFC107] text-[#1F2937] px-8 py-4 rounded-full font-bold transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <button
          onClick={() => setCurrentPage('shop')}
          className="flex items-center space-x-2 text-[#4DA8DA] hover:text-[#3A8AC0] mb-6 font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Continue Shopping</span>
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-[#1F2937]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Shopping Cart ({cart.length} {cart.length === 1 ? 'item' : 'items'})
                </h1>
                <button
                  onClick={clearCart}
                  className="text-red-500 hover:text-red-700 text-sm font-medium"
                >
                  Clear All
                </button>
              </div>

              <div className="space-y-4">
                {cart.map(item => (
                  <div
                    key={item.product.id}
                    className="flex gap-4 p-4 border border-gray-200 rounded-xl hover:border-[#4DA8DA] transition-colors"
                  >
                    <img
                      src={item.product.image_url}
                      alt={item.product.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-bold text-[#1F2937] mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        {item.product.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">Age: {item.product.age_group}</p>
                      <p className="text-lg font-bold text-[#1F2937]">₹{item.product.price}</p>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-red-500 hover:text-red-700 p-2"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                      <div className="flex items-center space-x-3 bg-gray-100 rounded-full px-3 py-1">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="text-[#1F2937] hover:text-[#4DA8DA]"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-semibold w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="text-[#1F2937] hover:text-[#4DA8DA]"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-24 space-y-4">
              <h2 className="text-xl font-bold text-[#1F2937]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Order Summary
              </h2>

              <div className="space-y-3 py-4 border-t border-b">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">₹{cartTotal}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-600">FREE</span>
                </div>
              </div>

              <div className="flex justify-between text-lg font-bold text-[#1F2937] py-2">
                <span>Total</span>
                <span>₹{cartTotal}</span>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  onClick={() => setShowCheckout(true)}
                  className="w-full bg-[#FFD93D] hover:bg-[#FFC107] text-[#1F2937] py-4 rounded-full font-bold transform hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  Proceed to Checkout
                </button>

                <button
                  onClick={handleWhatsAppCheckout}
                  className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white py-4 rounded-full font-bold flex items-center justify-center space-x-2 transform hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Order on WhatsApp</span>
                </button>
              </div>

              <p className="text-xs text-gray-500 text-center mt-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                Cash on Delivery available
              </p>
            </div>
          </div>
        </div>
      </div>

      {showCheckout && <CheckoutModal onClose={() => setShowCheckout(false)} />}
    </div>
  );
}
