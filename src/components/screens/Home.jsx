import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CalorieRing, MacroProgress } from '../ui/MacroBar';
import { BadgeGroup } from '../ui/Badge';
import { chefPlates } from '../../data/menu';

function FoodPhoto({ src, emoji, className }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && !error && (
        <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-orange-100 animate-pulse" />
      )}
      {!error && (
        <img
          src={src}
          alt=""
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`w-full h-full object-cover transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-amber-100 to-orange-100">
          <span className="text-5xl">{emoji}</span>
        </div>
      )}
    </div>
  );
}

export function Home({ onNavigate }) {
  const { dailyGoals, consumed, addToCart } = useApp();

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-[#F0F0F0] pb-24">
      {/* Header */}
      <div className="bg-white px-5 pt-12 pb-6">
        <div className="flex justify-between items-start animate-fade-in-up">
          <div>
            <p className="text-gray-400 text-sm">{today}</p>
            <h1 className="text-2xl font-bold mt-0.5 text-gray-900">Good morning</h1>
          </div>
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
            <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Today's Target Macros */}
      <div className="mx-4 mt-4 bg-white rounded-2xl p-5 shadow-sm animate-fade-in-up delay-75">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-base text-gray-900">Today's Macros</h2>
          <span className="text-xs text-coral font-medium">Edit Goals →</span>
        </div>

        <div className="flex items-center gap-5">
          <CalorieRing consumed={consumed.calories} goal={dailyGoals.calories} />

          <div className="flex-1 space-y-2.5">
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

      {/* Lyfe Intelligence Banner */}
      <div className="mx-4 mt-3 animate-fade-in-up delay-100">
        <div className="bg-gradient-to-r from-gray-900 to-gray-700 rounded-2xl p-5 text-white overflow-hidden relative">
          <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full bg-white/5" />
          <div className="absolute -right-2 bottom-0 w-20 h-20 rounded-full bg-white/5" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">✨</span>
              <h3 className="font-bold text-sm">Lyfe Intelligence</h3>
            </div>
            <p className="text-gray-300 text-xs leading-relaxed">
              Smart macro tracking tailored to your health goals
            </p>
            <button className="mt-3 bg-white/15 border border-white/20 px-4 py-1.5 rounded-full text-xs font-semibold">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Chef's Plates */}
      <div className="mt-5 animate-fade-in-up delay-150">
        <div className="flex items-center justify-between px-4 mb-3">
          <h2 className="font-bold text-base text-gray-900">Chef's Plates</h2>
          <button className="text-coral font-semibold text-sm">View All</button>
        </div>

        <div className="flex gap-3.5 px-4 overflow-x-auto pb-2">
          {chefPlates.map((plate) => (
            <div
              key={plate.id}
              className="bg-white rounded-2xl shadow-sm min-w-[260px] overflow-hidden flex-shrink-0 active:scale-[0.98] transition-transform duration-150"
            >
              <FoodPhoto
                src={plate.imageUrl}
                emoji="🍽️"
                className="h-36 w-full"
              />
              <div className="p-3.5">
                <h3 className="font-bold text-sm text-gray-900">{plate.name}</h3>
                <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{plate.description}</p>

                <div className="flex items-center gap-2.5 mt-2 text-xs">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                    <span className="font-semibold text-gray-700">{plate.macros.protein}g</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0" />
                    <span className="font-semibold text-gray-700">{plate.macros.fats}g</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-500 flex-shrink-0" />
                    <span className="font-semibold text-gray-700">{plate.macros.carbs}g</span>
                  </span>
                </div>

                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full text-xs font-semibold">
                      {plate.macros.calories} cal
                    </span>
                    <BadgeGroup badges={plate.badges} size="xs" />
                  </div>
                  <button
                    onClick={() => addToCart(plate)}
                    className="bg-coral text-white px-4 py-1.5 rounded-full text-xs font-bold active:scale-95 transition-transform"
                  >
                    Order
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Food Standards */}
      <div className="mx-4 mt-3 bg-white rounded-2xl p-4 shadow-sm animate-fade-in-up delay-200">
        <h3 className="font-bold text-sm text-gray-900">Our Standards</h3>
        <p className="text-gray-400 text-xs mt-1 leading-relaxed">
          Clean ingredients. Nutrient-dense. Never compromises on flavor.
        </p>
        <div className="flex gap-2 mt-3 flex-wrap">
          {[
            { label: 'No Seed Oils', color: 'bg-emerald-50 text-emerald-700' },
            { label: 'Organic', color: 'bg-green-50 text-green-700' },
            { label: 'Whole Grain', color: 'bg-amber-50 text-amber-700' },
            { label: 'Antibiotic-Free', color: 'bg-blue-50 text-blue-700' },
          ].map(({ label, color }) => (
            <span key={label} className={`${color} px-3 py-1 rounded-full text-xs font-semibold`}>
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-16 left-0 right-0 px-4 pb-4 bg-gradient-to-t from-[#F0F0F0] via-[#F0F0F0]/90 to-transparent pt-8 pointer-events-none">
        <div className="flex gap-3 pointer-events-auto">
          <button className="flex-1 bg-white border border-gray-200 rounded-full py-3.5 font-semibold text-gray-700 text-sm flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-transform">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Search Menu
          </button>
          <button
            onClick={() => onNavigate('order')}
            className="flex-1 bg-black text-white rounded-full py-3.5 font-bold text-sm shadow-lg active:scale-95 transition-transform"
          >
            Start Order
          </button>
        </div>
      </div>
    </div>
  );
}
