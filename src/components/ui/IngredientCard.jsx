import { useState } from 'react';
import { BadgeGroup } from './Badge';
import { GramSlider } from './GramSlider';
import { calculateMacros, calculatePrice } from '../../data/menu';

export function IngredientCard({ item, isSelected, grams, onSelect, onDeselect, onGramsChange }) {
  const [expanded, setExpanded] = useState(false);
  const currentGrams = grams || item.defaultGrams;
  const macros = calculateMacros(item, currentGrams);
  const price = calculatePrice(item, currentGrams);

  const handleToggle = () => {
    if (isSelected) {
      onDeselect(item.id);
    } else {
      onSelect(item, item.defaultGrams);
      setExpanded(true);
    }
  };

  return (
    <div
      className={`
        bg-white rounded-xl transition-all
        ${isSelected ? 'ring-2 ring-coral shadow-lg' : 'shadow-sm'}
      `}
    >
      {/* Selected badge */}
      {isSelected && (
        <div className="bg-coral text-white text-xs font-semibold px-3 py-1 rounded-t-xl">
          ● Selected
        </div>
      )}
      
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* Image/Emoji */}
          <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-3xl flex-shrink-0">
            {item.image}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate">{item.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="font-medium text-gray-700">${price.toFixed(2)}</span>
              <span className="font-bold text-gray-900">{macros.calories} CAL</span>
            </div>
            <div className="flex items-center gap-1 mt-2">
              <BadgeGroup badges={item.badges} size="xs" />
            </div>
          </div>

          {/* Checkbox / Action */}
          <button
            onClick={handleToggle}
            className={`
              w-7 h-7 rounded-lg border-2 flex items-center justify-center flex-shrink-0 transition-all
              ${isSelected 
                ? 'bg-coral border-coral text-white' 
                : 'border-gray-300 hover:border-gray-400'
              }
            `}
          >
            {isSelected && (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>
        </div>

        {/* Expanded gram selector */}
        {isSelected && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="text-xs text-gray-500 mb-2 text-center">Adjust portion size</div>
            <GramSlider
              defaultValue={currentGrams}
              min={Math.round(item.defaultGrams * 0.25)}
              max={Math.round(item.defaultGrams * 2.5)}
              step={5}
              onChange={(g) => onGramsChange(item.id, g)}
            />
            
            {/* Live macro preview */}
            <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
              <span>P: {macros.protein}g</span>
              <span>F: {macros.fats}g</span>
              <span>C: {macros.carbs}g</span>
              <span>Fiber: {macros.fiber}g</span>
            </div>
          </div>
        )}

        {/* Info button */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="absolute top-4 right-4 w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50"
        >
          <span className="text-sm">ⓘ</span>
        </button>
      </div>
    </div>
  );
}

export function IngredientList({ items, selectedItems, onSelect, onDeselect, onGramsChange }) {
  const selectedMap = new Map(selectedItems.map(s => [s.item.id, s.grams]));

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <IngredientCard
          key={item.id}
          item={item}
          isSelected={selectedMap.has(item.id)}
          grams={selectedMap.get(item.id)}
          onSelect={onSelect}
          onDeselect={onDeselect}
          onGramsChange={onGramsChange}
        />
      ))}
    </div>
  );
}
