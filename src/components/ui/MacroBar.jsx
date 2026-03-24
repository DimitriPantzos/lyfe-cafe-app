export function MacroBar({ macros, size = 'md', showLabels = true }) {
  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  return (
    <div className={`flex items-center gap-4 ${sizeClasses[size]}`}>
      <div className="flex items-center gap-1">
        <span className="w-2 h-2 rounded-full bg-red-500" />
        {showLabels && <span className="text-gray-500 uppercase text-[10px]">Protein</span>}
        <span className="font-semibold">{macros.protein}g</span>
      </div>
      <div className="flex items-center gap-1">
        <span className="w-2 h-2 rounded-full bg-orange-400" />
        {showLabels && <span className="text-gray-500 uppercase text-[10px]">Fats</span>}
        <span className="font-semibold">{macros.fats}g</span>
      </div>
      <div className="flex items-center gap-1">
        <span className="w-2 h-2 rounded-full bg-pink-500" />
        {showLabels && <span className="text-gray-500 uppercase text-[10px]">Carbs</span>}
        <span className="font-semibold">{macros.carbs}g</span>
      </div>
      <div className="flex items-center gap-1">
        <span className="w-2 h-2 rounded-full bg-gray-300" />
        {showLabels && <span className="text-gray-500 uppercase text-[10px]">Fiber</span>}
        <span className="font-semibold">{macros.fiber}g</span>
      </div>
    </div>
  );
}

export function MacroProgress({ consumed, goal, label, color }) {
  const percentage = Math.min((consumed / goal) * 100, 100);
  
  return (
    <div className="flex-1">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-gray-500 uppercase">{label}</span>
        <span className="text-xs font-medium">
          {Math.round(consumed)}/{goal}g
        </span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export function CalorieRing({ consumed, goal, size = 120 }) {
  const remaining = Math.max(goal - consumed, 0);
  const percentage = Math.min((consumed / goal) * 100, 100);
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E5E7EB"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#FF6B4A"
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold">{remaining}</span>
        <span className="text-xs text-gray-500">cal left</span>
      </div>
    </div>
  );
}
