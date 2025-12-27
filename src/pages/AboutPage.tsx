import { Heart, Shield, Star, Target } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-[#FFD93D] to-[#FFA07A] py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1F2937] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            About Toywala
          </h1>
          <p className="text-xl text-[#1F2937] opacity-90" style={{ fontFamily: 'Inter, sans-serif' }}>
            Bringing Joy and Learning Together
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <img
              src="https://images.pexels.com/photos/1319572/pexels-photo-1319572.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Happy kids with toys"
              className="rounded-2xl shadow-2xl"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-[#1F2937]" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Our Story
            </h2>
            <p className="text-gray-700 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
              Toywala was born from a simple belief: every child deserves access to safe, quality toys that spark
              imagination and foster learning. Located in the heart of Rourkela, we've been serving families with
              carefully curated toys that combine fun with educational value.
            </p>
            <p className="text-gray-700 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
              We understand that choosing the right toy is about more than just entertainment. It's about supporting
              your child's development, encouraging creativity, and creating lasting memories. That's why every
              product in our collection is handpicked for quality, safety, and educational value.
            </p>
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-[#1F2937] mb-12" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Our Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center transform hover:scale-105 transition-all duration-300">
              <div className="bg-gradient-to-br from-[#FF6F61] to-[#FF8A80] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#1F2937] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Quality
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                We never compromise on quality. Every toy is tested and verified to meet the highest standards.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center transform hover:scale-105 transition-all duration-300">
              <div className="bg-gradient-to-br from-[#4DA8DA] to-[#5BC0DE] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#1F2937] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Safety
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                Child safety is our top priority. All products are certified and free from harmful materials.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center transform hover:scale-105 transition-all duration-300">
              <div className="bg-gradient-to-br from-[#FFD93D] to-[#FFC107] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#1F2937] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Happiness
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                We measure our success by the smiles on children's faces and satisfied parents.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#4DA8DA] to-[#5BC0DE] rounded-3xl p-12 text-white text-center">
          <Target className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Our Mission
          </h2>
          <p className="text-lg max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
            To make quality, educational toys accessible to every family in Rourkela and beyond. We're committed
            to supporting child development through play, one toy at a time.
          </p>
        </div>

        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-[#1F2937] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Why Choose Toywala?
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto text-left">
            {[
              'Carefully curated collection of safe, quality toys',
              'Educational value in every product',
              'Competitive prices with regular offers',
              'Fast and reliable delivery',
              'Responsive customer service',
              'Easy returns and exchanges'
            ].map((point, index) => (
              <div key={index} className="flex items-start space-x-3 bg-white rounded-xl p-4 shadow-md">
                <div className="bg-[#FFD93D] rounded-full p-1 mt-1">
                  <Star className="w-4 h-4 text-[#1F2937] fill-current" />
                </div>
                <p className="text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
