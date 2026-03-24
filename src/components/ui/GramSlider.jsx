import { useState, useEffect } from 'react';

export function GramSlider({ defaultValue, min = 10, max = 300, step = 10, onChange }) {
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  const handleChange = (newValue) => {
    setValue(newValue);
    onChange?.(newValue);
  };

  // Generate quick select options
  const quickOptions = [
    Math.round(defaultValue * 0.5),
    defaultValue,
    Math.round(defaultValue * 1.5),
  ].filter(v => v >= min && v <= max);

  return (
    <div className="space-y-3">
      {/* Quick select pills */}
      <div className="flex items-center justify-center gap-2">
        {quickOptions.map((opt) => (
          <button
            key={opt}
            onClick={() => handleChange(opt)}
            className={`
              px-4 py-1.5 rounded-full text-sm font-medium transition-all
              ${value === opt
                ? 'bg-coral text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }
            `}
          >
            {opt}g
          </button>
        ))}
      </div>

      {/* Slider */}
      <div className="px-2">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => handleChange(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-coral"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>{min}g</span>
          <span className="font-semibold text-coral">{value}g</span>
          <span>{max}g</span>
        </div>
      </div>
    </div>
  );
}

export function GramInput({ value, onChange, min = 10, max = 500 }) {
  const [inputValue, setInputValue] = useState(value.toString());

  const handleBlur = () => {
    let num = parseInt(inputValue, 10);
    if (isNaN(num)) num = value;
    num = Math.max(min, Math.min(max, num));
    setInputValue(num.toString());
    onChange(num);
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => onChange(Math.max(min, value - 10))}
        className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-lg font-bold text-gray-600 hover:bg-gray-200"
      >
        −
      </button>
      <div className="relative">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onBlur={handleBlur}
          className="w-16 text-center font-semibold text-lg border-b-2 border-coral bg-transparent focus:outline-none"
        />
        <span className="absolute -right-2 bottom-0 text-xs text-gray-400">g</span>
      </div>
      <button
        onClick={() => onChange(Math.min(max, value + 10))}
        className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-lg font-bold text-gray-600 hover:bg-gray-200"
      >
        +
      </button>
    </div>
  );
}
