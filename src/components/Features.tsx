import { Leaf, Heart, Truck, Users } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: 'Organic Farming',
    description: 'We grow food without chemicals. Our farm is natural and clean.'
  },
  {
    icon: Heart,
    title: 'Locally Sourced',
    description: 'We help farmers near you. Food travels less distance.'
  },
  {
    icon: Truck,
    title: 'Fresh Delivery',
    description: 'We bring fresh food to your house very fast.'
  },
  {
    icon: Users,
    title: 'Community First',
    description: 'We make friends with farmers and people who buy food.'
  }
];

export default function Features() {
  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We work hard to give you good food. Our farm helps the earth stay healthy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                  <Icon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
