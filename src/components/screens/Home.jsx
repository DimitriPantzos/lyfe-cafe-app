import { useApp } from '../../context/AppContext';
import { CalorieRing, MacroProgress } from '../ui/MacroBar';
import { BadgeGroup } from '../ui/Badge';
import { chefPlates } from '../../data/menu';

export function Home({ onNavigate }) {
  const { dailyGoals, consumed, addToCart, cart } = useApp();
  
  const today = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white px-5 pt-12 pb-6">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-gray-500 text-sm">{today}</p>
            <h1 className="text-2xl font-bold mt-1">Welcome back</h1>
          </div>
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
            <span className="text-xl">👤</span>
          </button>
        </div>

        {/* Daily Macro Progress */}
        <div className="flex gap-3 mt-6">
          <MacroProgress
            consumed={consumed.protein}
            goal={dailyGoals.protein}
            label="Protein"
            color="bg-red-500"
          />
          <MacroProgress
            consumed={consumed.fats}
            goal={dailyGoals.fats}
            label="Fats"
            color="bg-orange-400"
          />
          <MacroProgress
            consumed={consumed.carbs}
            goal={dailyGoals.carbs}
            label="Carbs"
            color="bg-pink-500"
          />
        </div>
      </div>

      {/* Lyfe Intelligence Banner */}
      <div className="mx-5 mt-4">
        <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-2xl p-5 text-white">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">✨</span>
              <div>
                <h3 className="font-semibold">Lyfe Intelligence</h3>
                <p className="text-sm text-gray-300 mt-1">
                  Smart features to help you reach your health goals
                </p>
              </div>
            </div>
            <button className="bg-white/20 px-3 py-1.5 rounded-full text-sm font-medium">
              Learn More →
            </button>
          </div>
        </div>
      </div>

      {/* Today's Target Macros */}
      <div className="mx-5 mt-4 bg-white rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-lg">Today's Target Macros</h2>
          <span className="text-gray-400">›</span>
        </div>
        
        <div className="flex items-center gap-6">
          <CalorieRing consumed={consumed.calories} goal={dailyGoals.calories} />
          
          <div className="flex-1 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">{consumed.calories} cal</span>
              <span className="text-gray-500">{dailyGoals.calories} cal</span>
            </div>
            <div className="text-xs text-gray-400 text-center">
              Consumed → Goal
            </div>
            
            <div className="space-y-2 mt-4">
              <MacroProgress
                consumed={consumed.protein}
                goal={dailyGoals.protein}
                label="Protein"
                color="bg-red-500"
              />
              <MacroProgress
                consumed={consumed.fats}
                goal={dailyGoals.fats}
                label="Fats"
                color="bg-orange-400"
              />
              <MacroProgress
                consumed={consumed.carbs}
                goal={dailyGoals.carbs}
                label="Carbs"
                color="bg-pink-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Chef's Plates */}
      <div className="mt-6">
        <div className="flex items-center justify-between px-5 mb-4">
          <h2 className="font-semibold text-lg">Try Our Chef's Plates</h2>
          <button className="text-coral font-medium text-sm">View All →</button>
        </div>

        <div className="flex gap-4 px-5 overflow-x-auto pb-4 -mx-5 px-5">
          {chefPlates.map((plate) => (
            <div
              key={plate.id}
              className="bg-white rounded-2xl shadow-sm min-w-[280px] overflow-hidden flex-shrink-0"
            >
              <div className="h-40 bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center text-6xl">
                🍽️
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg">{plate.name}</h3>
                
                {/* Macros row */}
                <div className="flex items-center gap-3 mt-2 text-xs">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    <span className="font-medium">{plate.macros.protein}g</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                    <span className="font-medium">{plate.macros.fats}g</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                    <span className="font-medium">{plate.macros.carbs}g</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                    <span className="font-medium">{plate.macros.fiber}g</span>
                  </span>
                </div>

                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-gray-100 px-2 py-1 rounded-full text-sm font-medium">
                      {plate.macros.calories} cal
                    </span>
                    <BadgeGroup badges={plate.badges} size="xs" />
                  </div>
                  <button
                    onClick={() => addToCart(plate)}
                    className="bg-coral text-white px-4 py-2 rounded-full text-sm font-semibold"
                  >
                    Order now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Food Standards */}
      <div className="mx-5 mt-4 bg-white rounded-2xl p-5">
        <h3 className="font-semibold">Our food standards</h3>
        <p className="text-gray-500 text-sm mt-1">
          Clean ingredients and nutrition-dense food that never compromises on flavor
        </p>
        <div className="flex gap-2 mt-3">
          <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium">
            No Seed Oils
          </span>
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
            Organic
          </span>
          <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-medium">
            Whole Grain
          </span>
        </div>
      </div>

      {/* Sticky Bottom */}
      <div className="fixed bottom-16 left-0 right-0 px-5 pb-4 bg-gradient-to-t from-gray-50 via-gray-50 pt-6">
        <div className="flex gap-3">
          <button className="flex-1 bg-white border border-gray-200 rounded-full py-3.5 font-semibold text-gray-700 flex items-center justify-center gap-2">
            <span>🔍</span> Search
          </button>
          <button
            onClick={() => onNavigate('order')}
            className="flex-1 bg-black text-white rounded-full py-3.5 font-semibold"
          >
            Start New Order
          </button>
        </div>
      </div>
    </div>
  );
}
