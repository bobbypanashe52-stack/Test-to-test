import { Calendar, Sun, Cloud, Snowflake, Flower } from 'lucide-react';

const seasons = [
  {
    name: 'Spring',
    icon: Flower,
    color: 'from-pink-400 to-purple-400',
    crops: ['Lettuce', 'Peas', 'Radishes', 'Spinach', 'Carrots'],
    description: 'Good time to plant crops that like cold weather'
  },
  {
    name: 'Summer',
    icon: Sun,
    color: 'from-yellow-400 to-orange-400',
    crops: ['Tomatoes', 'Corn', 'Peppers', 'Cucumbers', 'Squash'],
    description: 'Hot weather makes plants grow a lot'
  },
  {
    name: 'Fall',
    icon: Cloud,
    color: 'from-orange-400 to-red-400',
    crops: ['Pumpkins', 'Kale', 'Broccoli', 'Cauliflower', 'Brussels Sprouts'],
    description: 'Weather gets cold again for strong plants'
  },
  {
    name: 'Winter',
    icon: Snowflake,
    color: 'from-blue-400 to-cyan-400',
    crops: ['Cabbage', 'Leeks', 'Winter Squash', 'Root Vegetables', 'Garlic'],
    description: 'Time to save food and think about next year'
  }
];

export default function SeasonalCalendar() {
  const currentMonth = new Date().getMonth();
  let currentSeason = 'Spring';

  if (currentMonth >= 2 && currentMonth <= 4) currentSeason = 'Spring';
  else if (currentMonth >= 5 && currentMonth <= 7) currentSeason = 'Summer';
  else if (currentMonth >= 8 && currentMonth <= 10) currentSeason = 'Fall';
  else currentSeason = 'Winter';

  return (
    <div className="bg-gradient-to-br from-green-50 to-blue-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Calendar className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Seasonal Planting Calendar</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            See what grows in each season. Plan your garden for all year.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {seasons.map((season, index) => {
            const Icon = season.icon;
            const isCurrentSeason = season.name === currentSeason;

            return (
              <div
                key={index}
                className={`bg-white rounded-xl shadow-lg overflow-hidden transform transition-all hover:scale-105 ${
                  isCurrentSeason ? 'ring-4 ring-green-500' : ''
                }`}
              >
                <div className={`bg-gradient-to-br ${season.color} p-6 text-white relative`}>
                  <Icon className="w-12 h-12 mb-2" />
                  <h3 className="text-2xl font-bold">{season.name}</h3>
                  {isCurrentSeason && (
                    <span className="absolute top-4 right-4 bg-white text-green-600 px-3 py-1 rounded-full text-xs font-bold">
                      Current
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <p className="text-sm text-gray-600 mb-4">{season.description}</p>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">What to Plant:</h4>
                    <ul className="space-y-1">
                      {season.crops.map((crop, idx) => (
                        <li key={idx} className="text-sm text-gray-700 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                          {crop}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
