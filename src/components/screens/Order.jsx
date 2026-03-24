import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BadgeGroup } from '../ui/Badge';
import { MacroBar } from '../ui/MacroBar';
import { chefPlates, signatureSmoothies } from '../../data/menu';

const categories = ['Recents', 'Plates', 'Breakfast', 'Smoothies', 'Coffee', 'Bowls'];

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
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white px-5 pt-12 pb-4 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <button className="p-2 -ml-2">
            <span className="text-xl">☰</span>
          </button>
          
          {/* Pickup/Delivery Toggle */}
          <div className="flex items-center bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setOrderType('pickup')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                orderType === 'pickup' ? 'bg-black text-white' : 'text-gray-600'
              }`}
            >
              Pickup
            </button>
            <button
              onClick={() => setOrderType('delivery')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                orderType === 'delivery' ? 'bg-black text-white' : 'text-gray-600'
              }`}
            >
              Delivery
            </button>
          </div>

          {/* Time */}
          <button className="flex items-center gap-1 text-sm">
            <span>🕐</span>
            <span className="font-medium">8:45pm</span>
          </button>

          <button className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
            <span>👤</span>
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-1 mt-4 overflow-x-auto -mx-5 px-5 pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-black text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Plate Banner */}
      {activeCategory === 'Plates' && (
        <div className="mx-5 mt-4">
          <div className="bg-gradient-to-br from-amber-50 to-orange-100 rounded-2xl p-5 relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-xl font-bold">Custom Plate</h2>
              <p className="text-gray-600 text-sm mt-1">
                Personalized to your nutritional goals
              </p>
              <button
                onClick={handleStartPlate}
                className="mt-4 bg-white px-6 py-2.5 rounded-full font-semibold shadow-sm"
              >
                Create Now
              </button>
            </div>
            <div className="absolute right-0 top-0 bottom-0 w-1/2 flex items-center justify-center text-7xl opacity-50">
              🍽️🥗🥦
            </div>
          </div>
        </div>
      )}

      {/* Custom Smoothie Banner */}
      {activeCategory === 'Smoothies' && (
        <div className="mx-5 mt-4">
          <div className="bg-gradient-to-br from-purple-50 to-pink-100 rounded-2xl p-5 relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-xl font-bold">Custom Smoothie</h2>
              <p className="text-gray-600 text-sm mt-1">
                Build your perfect blend
              </p>
              <button
                onClick={handleStartSmoothie}
                className="mt-4 bg-white px-6 py-2.5 rounded-full font-semibold shadow-sm"
              >
                Create Now
              </button>
            </div>
            <div className="absolute right-0 top-0 bottom-0 w-1/2 flex items-center justify-center text-7xl opacity-50">
              🥤🍓🫐
            </div>
          </div>
        </div>
      )}

      {/* Menu Items */}
      <div className="px-5 mt-6">
        <h2 className="font-semibold text-lg mb-4">
          {activeCategory === 'Plates' && "Chef's Plates"}
          {activeCategory === 'Smoothies' && 'Signature Smoothies'}
          {!['Plates', 'Smoothies'].includes(activeCategory) && activeCategory}
        </h2>

        <div className="space-y-4">
          {activeCategory === 'Plates' &&
            chefPlates.map((item) => (
              <MenuCard key={item.id} item={item} onAdd={() => addToCart(item)} />
            ))}

          {activeCategory === 'Smoothies' &&
            signatureSmoothies.map((item) => (
              <MenuCard key={item.id} item={item} onAdd={() => addToCart(item)} />
            ))}

          {!['Plates', 'Smoothies'].includes(activeCategory) && (
            <div className="text-center py-12 text-gray-400">
              <span className="text-4xl block mb-2">🍽️</span>
              <p>Coming soon</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MenuCard({ item, onAdd }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      <div className="h-48 bg-gradient-to-br from-amber-100 to-orange-50 flex items-center justify-center text-6xl relative">
        🍽️
        <button className="absolute top-3 right-3 w-7 h-7 bg-white/80 rounded-full flex items-center justify-center text-gray-500">
          ⓘ
        </button>
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-lg">{item.name}</h3>
        <p className="text-gray-500 text-sm mt-1 line-clamp-2">{item.description}</p>
        
        <div className="flex items-center gap-2 mt-3">
          <span className="font-semibold">${item.price.toFixed(2)}</span>
          <span className="font-bold">{item.macros.calories} CAL</span>
          <BadgeGroup badges={item.badges} size="xs" />
        </div>

        {/* Macro Bar */}
        <div className="mt-3">
          <MacroBar macros={item.macros} size="sm" />
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-4">
          <button className="flex-1 border border-gray-200 rounded-full py-2.5 font-semibold text-gray-700">
            Customize
          </button>
          <button
            onClick={onAdd}
            className="flex-1 bg-gray-100 rounded-full py-2.5 font-semibold text-gray-900 flex items-center justify-center gap-1"
          >
            Add <span className="text-lg">+</span>
          </button>
        </div>
      </div>
    </div>
  );
}
