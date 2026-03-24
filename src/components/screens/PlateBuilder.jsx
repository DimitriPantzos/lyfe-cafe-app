import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { IngredientList } from '../ui/IngredientCard';
import { proteins, bases, veggies, sauces, garnishes } from '../../data/menu';

const tabs = [
  { id: 'protein', label: 'Protein', items: proteins },
  { id: 'base', label: 'Base', items: bases },
  { id: 'veggies', label: 'Veggies', items: veggies },
  { id: 'sauces', label: 'Sauces', items: sauces },
  { id: 'garnishes', label: 'Garnishes', items: garnishes },
];

export function PlateBuilder({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('protein');
  const [unit, setUnit] = useState('grams');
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
  const activeItems = tabs.find(t => t.id === activeTab)?.items || [];

  const handleAddToCart = () => {
    addBuildToCart();
    onNavigate('cart');
  };

  const handleBack = () => {
    if (currentBuild.items.length > 0) {
      if (confirm('Discard current plate?')) {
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
            <h1 className="font-bold text-lg">Custom Plate</h1>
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
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
                activeTab === tab.id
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
            <h2 className="font-semibold text-lg capitalize">{activeTab}</h2>
            <button className="text-gray-400 text-sm">ⓘ</button>
          </div>
          <span className="text-sm text-gray-500">
            {currentBuild.items.filter(i => 
              tabs.find(t => t.id === activeTab)?.items.some(item => item.id === i.item.id)
            ).length} selected
          </span>
        </div>
        
        {activeTab === 'protein' && (
          <p className="text-sm text-gray-500 mt-1">Select Your Ingredients</p>
        )}
      </div>

      {/* Ingredients List */}
      <div className="px-5">
        <IngredientList
          items={activeItems}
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
          <div className="flex items-center gap-4 text-sm">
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
