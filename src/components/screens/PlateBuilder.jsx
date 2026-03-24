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

  const selectedInTab = currentBuild.items.filter(i =>
    tabs.find(t => t.id === activeTab)?.items.some(item => item.id === i.item.id)
  ).length;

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
    <div className="min-h-screen bg-[#F0F0F0] pb-36">
      {/* Header */}
      <div className="bg-white px-5 pt-12 pb-0 sticky top-0 z-20 shadow-sm">
        <div className="flex items-center justify-between pb-3">
          <button onClick={handleBack} className="p-2 -ml-2 active:scale-90 transition-transform">
            <svg className="w-6 h-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="text-center">
            <h1 className="font-bold text-base text-gray-900">Custom Plate</h1>
            {currentBuild.items.length > 0 && (
              <p className="text-xs text-gray-400 mt-0.5">{currentBuild.items.length} ingredient{currentBuild.items.length !== 1 ? 's' : ''} selected</p>
            )}
          </div>

          {/* Unit Toggle */}
          <div className="flex items-center bg-gray-100 rounded-full p-0.5">
            <button
              onClick={() => setUnit('grams')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                unit === 'grams' ? 'bg-black text-white' : 'text-gray-500'
              }`}
            >
              g
            </button>
            <button
              onClick={() => setUnit('ounces')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                unit === 'ounces' ? 'bg-black text-white' : 'text-gray-500'
              }`}
            >
              oz
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto -mx-5 px-5 border-t border-gray-100">
          {tabs.map((tab) => {
            const count = currentBuild.items.filter(i =>
              tab.items.some(item => item.id === i.item.id)
            ).length;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 text-sm font-semibold whitespace-nowrap border-b-2 transition-all flex items-center gap-1.5 ${
                  activeTab === tab.id
                    ? 'border-coral text-coral'
                    : 'border-transparent text-gray-400'
                }`}
              >
                {tab.label}
                {count > 0 && (
                  <span className={`text-xs rounded-full w-4 h-4 flex items-center justify-center ${
                    activeTab === tab.id ? 'bg-coral text-white' : 'bg-gray-200 text-gray-500'
                  }`}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Section Header */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-sm text-gray-900 capitalize">{activeTab}</h2>
          <span className="text-xs text-gray-400">
            {selectedInTab > 0 ? `${selectedInTab} selected` : 'Tap to select'}
          </span>
        </div>
      </div>

      {/* Ingredients List */}
      <div className="px-4 pb-4">
        <IngredientList
          items={activeItems}
          selectedItems={currentBuild.items}
          onSelect={addToBuild}
          onDeselect={removeFromBuild}
          onGramsChange={updateBuildItemGrams}
        />
      </div>

      {/* Sticky Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-4 safe-bottom shadow-[0_-4px_24px_rgba(0,0,0,0.06)] z-30">
        {/* Live macro tracker */}
        <div className="grid grid-cols-4 gap-2 mb-3">
          {[
            { label: 'Protein', value: totals.protein, unit: 'g', color: 'text-red-500', bg: 'bg-red-50' },
            { label: 'Fats', value: totals.fats, unit: 'g', color: 'text-orange-400', bg: 'bg-orange-50' },
            { label: 'Carbs', value: totals.carbs, unit: 'g', color: 'text-pink-500', bg: 'bg-pink-50' },
            { label: 'Fiber', value: totals.fiber, unit: 'g', color: 'text-gray-400', bg: 'bg-gray-50' },
          ].map(({ label, value, unit: u, color, bg }) => (
            <div key={label} className={`${bg} rounded-xl py-1.5 text-center`}>
              <div className={`text-sm font-bold ${color}`}>{value}{u}</div>
              <div className="text-[9px] text-gray-400 uppercase mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        <button
          onClick={handleAddToCart}
          disabled={currentBuild.items.length === 0}
          className={`w-full py-4 rounded-full font-bold text-base flex items-center justify-between px-6 transition-all ${
            currentBuild.items.length > 0
              ? 'bg-black text-white active:scale-[0.98]'
              : 'bg-gray-100 text-gray-400 cursor-default'
          }`}
        >
          <div className="flex items-center gap-2">
            <span>Add to Cart</span>
            {currentBuild.items.length > 0 && (
              <span className="bg-white/20 text-xs px-2 py-0.5 rounded-full">{totals.calories} cal</span>
            )}
          </div>
          <span>{currentBuild.items.length > 0 ? `$${totals.price.toFixed(2)}` : '—'}</span>
        </button>
      </div>
    </div>
  );
}
