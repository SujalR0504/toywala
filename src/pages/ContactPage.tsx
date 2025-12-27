import { MapPin, Phone, Instagram, Mail, MessageCircle, Clock } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '919861112345';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Hello Toywala!\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-[#4DA8DA] to-[#5BC0DE] py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Get in Touch
          </h1>
          <p className="text-xl text-white opacity-90" style={{ fontFamily: 'Inter, sans-serif' }}>
            We'd love to hear from you!
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-[#1F2937] mb-8" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Contact Information
            </h2>

            <div className="space-y-6">
              <a
                href={`tel:+${whatsappNumber}`}
                className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="bg-[#4DA8DA] bg-opacity-10 p-4 rounded-full">
                  <Phone className="w-6 h-6 text-[#4DA8DA]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1F2937] mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    Phone
                  </h3>
                  <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                    +91 {whatsappNumber.slice(2)}
                  </p>
                </div>
              </a>

              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="bg-[#25D366] bg-opacity-10 p-4 rounded-full">
                  <MessageCircle className="w-6 h-6 text-[#25D366]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1F2937] mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    WhatsApp
                  </h3>
                  <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Chat with us instantly
                  </p>
                </div>
              </a>

              <a
                href="https://instagram.com/toywala.rkl"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="bg-[#FF6F61] bg-opacity-10 p-4 rounded-full">
                  <Instagram className="w-6 h-6 text-[#FF6F61]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1F2937] mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    Instagram
                  </h3>
                  <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                    @toywala.rkl
                  </p>
                </div>
              </a>

              <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-md">
                <div className="bg-[#FFD93D] bg-opacity-20 p-4 rounded-full">
                  <MapPin className="w-6 h-6 text-[#1F2937]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1F2937] mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    Location
                  </h3>
                  <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Rourkela, Odisha, India
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-md">
                <div className="bg-[#4DA8DA] bg-opacity-10 p-4 rounded-full">
                  <Clock className="w-6 h-6 text-[#4DA8DA]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1F2937] mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    Business Hours
                  </h3>
                  <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Monday - Sunday: 9:00 AM - 8:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-[#1F2937] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Send us a Message
              </h2>

              {submitted ? (
                <div className="text-center py-12">
                  <Mail className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-[#1F2937] mb-2">Message Sent!</h3>
                  <p className="text-gray-600">Opening WhatsApp...</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4DA8DA] focus:border-transparent"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4DA8DA] focus:border-transparent"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                      Your Message *
                    </label>
                    <textarea
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4DA8DA] focus:border-transparent"
                      rows={5}
                      placeholder="How can we help you?"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#FFD93D] hover:bg-[#FFC107] text-[#1F2937] py-4 rounded-full font-bold transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center space-x-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Send via WhatsApp</span>
                  </button>

                  <p className="text-xs text-gray-500 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
                    This will open WhatsApp with your message pre-filled
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-[#FFD93D] to-[#FFA07A] rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold text-[#1F2937] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Visit Our Instagram
          </h2>
          <p className="text-[#1F2937] opacity-90 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            See our latest products, offers, and happy customers!
          </p>
          <a
            href="https://instagram.com/toywala.rkl"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-white text-[#1F2937] px-8 py-4 rounded-full font-bold hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            <Instagram className="w-6 h-6" />
            <span>@toywala.rkl</span>
          </a>
        </div>
      </div>
    </div>
  );
}
