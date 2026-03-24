import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { IngredientList } from '../ui/IngredientCard';
import { 
  smoothieFruits, 
  smoothieProteins, 
  smoothieSupplements, 
  smoothieSuperfoods 
} from '../../data/menu';

const tabs = [
  { id: 'ingredients', label: 'Ingredients', items: smoothieFruits },
  { id: 'protein', label: 'Protein', items: smoothieProteins },
  { id: 'supplements', label: 'Supplements', items: smoothieSupplements },
  { id: 'superfoods', label: 'Superfoods', items: smoothieSuperfoods },
];

// Liquids for base
const liquids = [
  {
    id: 'whole-milk',
    name: 'Whole Milk',
    image: '🥛',
    pricePerServing: 0.50,
    defaultGrams: 240,
    per100g: { calories: 61, protein: 3.2, fats: 3.3, carbs: 4.8, fiber: 0 },
    badges: ['GF', 'V'],
  },
  {
    id: 'oat-milk',
    name: 'Oat Milk',
    image: '🌾',
    pricePerServing: 0.75,
    defaultGrams: 240,
    per100g: { calories: 50, protein: 1, fats: 1.5, carbs: 9, fiber: 0.8 },
    badges: ['GF', 'VG', 'V'],
  },
  {
    id: 'almond-milk',
    name: 'Almond Milk',
    image: '🥜',
    pricePerServing: 0.60,
    defaultGrams: 240,
    per100g: { calories: 15, protein: 0.5, fats: 1.2, carbs: 0.5, fiber: 0 },
    badges: ['GF', 'VG', 'V', 'P'],
  },
  {
    id: 'coconut-water',
    name: 'Coconut Water',
    image: '🥥',
    pricePerServing: 0.80,
    defaultGrams: 240,
    per100g: { calories: 19, protein: 0.7, fats: 0.2, carbs: 3.7, fiber: 1.1 },
    badges: ['GF', 'VG', 'V', 'P'],
  },
];

export function SmoothieBuilder({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('ingredients');
  const [unit, setUnit] = useState('grams');
  const [showLiquids, setShowLiquids] = useState(false);
  const {
    currentBuild,
    getBuildTotals,
    addToBuild,
    removeFromBuild,
    updateBuildItemGrams,
    addBuildToCart,
    clearBuild,
  } = useApp();

  const totals = getBuildTotals();
  
  const getActiveItems = () => {
    if (showLiquids) return liquids;
    return tabs.find(t => t.id === activeTab)?.items || [];
  };

  const handleAddToCart = () => {
    addBuildToCart();
    onNavigate('cart');
  };

  const handleBack = () => {
    if (currentBuild.items.length > 0) {
      if (confirm('Discard current smoothie?')) {
        clearBuild();
        onNavigate('order');
      }
    } else {
      onNavigate('order');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      {/* Header */}
      <div className="bg-white px-5 pt-12 pb-4 sticky top-0 z-20 shadow-sm">
        <div className="flex items-center justify-between">
          <button onClick={handleBack} className="p-2 -ml-2">
            <span className="text-2xl">←</span>
          </button>
          
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-lg">Custom Smoothie</h1>
            <button className="text-gray-400">✏️</button>
          </div>

          <button className="p-2 -mr-2">
            <span className="text-xl">⚙️</span>
          </button>
        </div>

        {/* Unit Toggle */}
        <div className="flex justify-center mt-3">
          <div className="flex items-center bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setUnit('grams')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                unit === 'grams' ? 'bg-black text-white' : 'text-gray-600'
              }`}
            >
              grams
            </button>
            <button
              onClick={() => setUnit('ounces')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                unit === 'ounces' ? 'bg-black text-white' : 'text-gray-600'
              }`}
            >
              ounces
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-1 mt-4 overflow-x-auto -mx-5 px-5">
          <button
            onClick={() => { setShowLiquids(true); }}
            className={`px-4 py-2 text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
              showLiquids
                ? 'border-black text-black'
                : 'border-transparent text-gray-500'
            }`}
          >
            Liquids
          </button>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setShowLiquids(false); }}
              className={`px-4 py-2 text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
                !showLiquids && activeTab === tab.id
                  ? 'border-black text-black'
                  : 'border-transparent text-gray-500'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Section Header */}
      <div className="px-5 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="font-semibold text-lg">
              {showLiquids ? 'Liquids' : tabs.find(t => t.id === activeTab)?.label}
            </h2>
            <button className="text-gray-400 text-sm">ⓘ</button>
          </div>
          <span className="text-sm text-gray-500">
            {currentBuild.items.length} total selected
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-1">Select Your Ingredients</p>
      </div>

      {/* Ingredients List */}
      <div className="px-5">
        <IngredientList
          items={getActiveItems()}
          selectedItems={currentBuild.items}
          onSelect={addToBuild}
          onDeselect={removeFromBuild}
          onGramsChange={updateBuildItemGrams}
        />
      </div>

      {/* Sticky Footer with Macros */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-5 py-4 safe-bottom">
        {/* Macro Tracker */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="text-gray-500">PROTEIN</span>
              <span className="font-semibold">{totals.protein}g</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-orange-400" />
              <span className="text-gray-500">FATS</span>
              <span className="font-semibold">{totals.fats}g</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-pink-500" />
              <span className="text-gray-500">CARBS</span>
              <span className="font-semibold">{totals.carbs}g</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-gray-300" />
              <span className="text-gray-500">FIBER</span>
              <span className="font-semibold">{totals.fiber}g</span>
            </span>
          </div>
          <span className="bg-coral text-white px-3 py-1 rounded-full text-sm font-bold">
            {totals.calories} cal
          </span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={currentBuild.items.length === 0}
          className={`w-full py-4 rounded-full font-bold text-lg flex items-center justify-between px-6 transition-all ${
            currentBuild.items.length > 0
              ? 'bg-black text-white'
              : 'bg-gray-200 text-gray-400'
          }`}
        >
          <span>Add To Cart</span>
          <span>${totals.price.toFixed(2)}</span>
        </button>
      </div>
    </div>
  );
}
