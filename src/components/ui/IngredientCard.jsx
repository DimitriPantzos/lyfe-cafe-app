import { useState } from 'react';
import { BadgeGroup } from './Badge';
import { GramSlider } from './GramSlider';
import { calculateMacros, calculatePrice } from '../../data/menu';

function FoodImage({ src, emoji, alt, className }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className={`relative overflow-hidden flex-shrink-0 ${className}`}>
      {!loaded && !error && (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 animate-pulse" />
      )}
      {!error && (
        <img
          src={src}
          alt={alt}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`w-full h-full object-cover transition-opacity duration-400 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100">
          <span className="text-3xl">{emoji}</span>
        </div>
      )}
    </div>
  );
}

export function IngredientCard({ item, isSelected, grams, onSelect, onDeselect, onGramsChange }) {
  const currentGrams = grams || item.defaultGrams;
  const macros = calculateMacros(item, currentGrams);
  const price = calculatePrice(item, currentGrams);

  const handleToggle = () => {
    if (isSelected) {
      onDeselect(item.id);
    } else {
      onSelect(item, item.defaultGrams);
    }
  };

  return (
    <div
      className={`
        bg-white rounded-2xl overflow-hidden transition-all duration-200
        ${isSelected
          ? 'ring-2 ring-coral shadow-[0_4px_20px_rgba(255,107,74,0.15)]'
          : 'shadow-sm active:scale-[0.99]'
        }
      `}
    >
      {/* Main content row */}
      <div className="flex items-stretch">
        <FoodImage
          src={item.imageUrl}
          emoji={item.image}
          alt={item.name}
          className="w-24 h-24 bg-gray-100"
        />

        <div className="flex-1 p-3 flex flex-col justify-between min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-900 text-sm leading-tight">{item.name}</h3>
              {item.description && (
                <p className="text-xs text-gray-400 mt-0.5 truncate">{item.description}</p>
              )}
            </div>
            <button
              onClick={handleToggle}
              className={`
                w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200
                ${isSelected
                  ? 'bg-coral border-coral text-white'
                  : 'border-gray-300'
                }
              `}
            >
              {isSelected && (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between mt-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-gray-900">${price.toFixed(2)}</span>
              <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                {macros.calories} cal
              </span>
            </div>
            <BadgeGroup badges={item.badges} size="xs" />
          </div>
        </div>
      </div>

      {/* Expanded gram selector */}
      {isSelected && (
        <div
          className="px-4 pb-4 pt-3 border-t border-gray-50"
          style={{ animation: 'expandDown 0.25s cubic-bezier(0.16,1,0.3,1) both' }}
        >
          <div className="text-xs text-gray-400 mb-3 text-center font-medium tracking-wide uppercase">
            Adjust portion
          </div>
          <GramSlider
            defaultValue={currentGrams}
            min={Math.round(item.defaultGrams * 0.25)}
            max={Math.round(item.defaultGrams * 2.5)}
            step={5}
            onChange={(g) => onGramsChange(item.id, g)}
          />

          {/* Live macro grid */}
          <div className="mt-3 grid grid-cols-4 gap-1.5">
            {[
              { label: 'Protein', value: macros.protein, color: 'text-red-500', bg: 'bg-red-50' },
              { label: 'Fats', value: macros.fats, color: 'text-orange-400', bg: 'bg-orange-50' },
              { label: 'Carbs', value: macros.carbs, color: 'text-pink-500', bg: 'bg-pink-50' },
              { label: 'Fiber', value: macros.fiber, color: 'text-gray-400', bg: 'bg-gray-50' },
            ].map(({ label, value, color, bg }) => (
              <div key={label} className={`text-center ${bg} rounded-xl py-1.5`}>
                <div className={`text-sm font-bold ${color}`}>{value}g</div>
                <div className="text-[9px] text-gray-400 uppercase mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      )}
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
