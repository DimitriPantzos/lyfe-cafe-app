import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BadgeGroup } from '../ui/Badge';
import { MacroBar } from '../ui/MacroBar';
import { chefPlates, signatureSmoothies } from '../../data/menu';

const categories = ['Plates', 'Smoothies', 'Breakfast', 'Coffee', 'Bowls'];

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

export function Order({ onNavigate }) {
  const [activeCategory, setActiveCategory] = useState('Plates');
  const [orderType, setOrderType] = useState('pickup');
  const { addToCart, startBuild } = useApp();

  const handleStartPlate = () => {
    startBuild('plate');
    onNavigate('plate-builder');
  };

  const handleStartSmoothie = () => {
    startBuild('smoothie');
    onNavigate('smoothie-builder');
  };

  return (
    <div className="min-h-screen bg-[#F0F0F0] pb-24">
      {/* Header */}
      <div className="bg-white px-5 pt-12 pb-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center justify-between">
          <button className="p-2 -ml-2">
            <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Pickup/Delivery Toggle */}
          <div className="flex items-center bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setOrderType('pickup')}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                orderType === 'pickup' ? 'bg-black text-white shadow-sm' : 'text-gray-500'
              }`}
            >
              Pickup
            </button>
            <button
              onClick={() => setOrderType('delivery')}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                orderType === 'delivery' ? 'bg-black text-white shadow-sm' : 'text-gray-500'
              }`}
            >
              Delivery
            </button>
          </div>

          <button className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
            <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-1 mt-4 overflow-x-auto -mx-5 px-5 pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-black text-white'
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Build Banner */}
      {activeCategory === 'Plates' && (
        <div className="mx-4 mt-4 animate-fade-in-up">
          <div
            className="rounded-2xl overflow-hidden relative cursor-pointer active:scale-[0.98] transition-transform duration-150"
            onClick={handleStartPlate}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/90 to-orange-400/90 z-10" />
            <img
              src="https://picsum.photos/seed/custom-plate-banner/800/300"
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="relative z-20 p-5">
              <div className="text-white/80 text-xs font-semibold uppercase tracking-widest mb-1">Build Your Own</div>
              <h2 className="text-white text-xl font-bold">Custom Plate</h2>
              <p className="text-white/80 text-sm mt-1">Personalized to your nutritional goals</p>
              <div className="mt-4 inline-flex items-center gap-2 bg-white text-gray-900 px-5 py-2 rounded-full text-sm font-bold shadow-md">
                Create Now
                <span className="text-base">→</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeCategory === 'Smoothies' && (
        <div className="mx-4 mt-4 animate-fade-in-up">
          <div
            className="rounded-2xl overflow-hidden relative cursor-pointer active:scale-[0.98] transition-transform duration-150"
            onClick={handleStartSmoothie}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/90 to-pink-500/90 z-10" />
            <img
              src="https://picsum.photos/seed/custom-smoothie-banner/800/300"
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="relative z-20 p-5">
              <div className="text-white/80 text-xs font-semibold uppercase tracking-widest mb-1">Build Your Own</div>
              <h2 className="text-white text-xl font-bold">Custom Smoothie</h2>
              <p className="text-white/80 text-sm mt-1">Build your perfect blend</p>
              <div className="mt-4 inline-flex items-center gap-2 bg-white text-gray-900 px-5 py-2 rounded-full text-sm font-bold shadow-md">
                Create Now
                <span className="text-base">→</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Menu Items */}
      <div className="px-4 mt-5">
        <h2 className="font-bold text-base text-gray-900 mb-3">
          {activeCategory === 'Plates' && "Chef's Plates"}
          {activeCategory === 'Smoothies' && 'Signature Smoothies'}
          {!['Plates', 'Smoothies'].includes(activeCategory) && activeCategory}
        </h2>

        <div className="space-y-4">
          {activeCategory === 'Plates' &&
            chefPlates.map((item) => (
              <MenuCard key={item.id} item={item} onAdd={() => addToCart(item)} emoji="🍽️" />
            ))}

          {activeCategory === 'Smoothies' &&
            signatureSmoothies.map((item) => (
              <MenuCard key={item.id} item={item} onAdd={() => addToCart(item)} emoji="🥤" />
            ))}

          {!['Plates', 'Smoothies'].includes(activeCategory) && (
            <div className="text-center py-16 text-gray-400">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">🍽️</span>
              </div>
              <p className="font-medium text-gray-500">Coming Soon</p>
              <p className="text-sm text-gray-400 mt-1">We're cooking something special</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MenuCard({ item, onAdd, emoji }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden animate-fade-in-up">
      <div className="relative">
        <FoodPhoto
          src={item.imageUrl}
          emoji={emoji}
          className="h-48 w-full"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        {/* Cal badge on photo */}
        <div className="absolute bottom-3 left-3">
          <span className="bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-full">
            {item.macros.calories} cal
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <BadgeGroup badges={item.badges} size="sm" />
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold text-base text-gray-900">{item.name}</h3>
            <p className="text-gray-400 text-xs mt-0.5 leading-relaxed line-clamp-2">{item.description}</p>
          </div>
          <span className="font-bold text-lg text-gray-900 flex-shrink-0">${item.price.toFixed(2)}</span>
        </div>

        {/* Macro Bar */}
        <div className="mt-3">
          <MacroBar macros={item.macros} size="sm" />
        </div>

        {/* Actions */}
        <div className="flex gap-2.5 mt-4">
          <button className="flex-1 border border-gray-200 rounded-full py-2.5 font-semibold text-gray-700 text-sm active:scale-95 transition-transform">
            Customize
          </button>
          <button
            onClick={onAdd}
            className="flex-1 bg-coral text-white rounded-full py-2.5 font-bold text-sm flex items-center justify-center gap-1 active:scale-95 transition-transform shadow-sm shadow-coral/30"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
