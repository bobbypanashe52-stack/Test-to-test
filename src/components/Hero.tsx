import { Sprout } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-green-50 to-emerald-100 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1459334/pexels-photo-1459334.jpeg"
          alt="Farm landscape"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-green-600 p-4 rounded-full">
              <Sprout className="w-12 h-12 text-white" />
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Fresh From Our Farm
            <span className="block text-green-600">To Your Table</span>
          </h1>

          <p className="text-xl text-gray-700 max-w-2xl mx-auto mb-8">
            We grow organic food on our farm. Everything is fresh and healthy. We do not use bad chemicals. Come join us and eat better food.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#products"
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Shop Products
            </a>
            <a
              href="#blog"
              className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold border-2 border-green-600 hover:bg-green-50 transition-colors"
            >
              Farming Tips
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
