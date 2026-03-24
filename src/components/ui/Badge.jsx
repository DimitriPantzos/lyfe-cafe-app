const badgeStyles = {
  GF: 'bg-orange-500 text-white',
  V: 'bg-black text-white',
  VG: 'bg-green-500 text-white',
  P: 'border border-gray-400 text-gray-600 bg-white',
  NSO: 'bg-emerald-600 text-white',
};

const badgeLabels = {
  GF: 'GF',
  V: 'V',
  VG: 'VG',
  P: 'P',
  NSO: 'NSO',
};

export function Badge({ type, size = 'sm' }) {
  const sizeClasses = {
    xs: 'w-5 h-5 text-[8px]',
    sm: 'w-6 h-6 text-[10px]',
    md: 'w-7 h-7 text-xs',
  };

  return (
    <span
      className={`
        inline-flex items-center justify-center rounded-full font-semibold
        ${sizeClasses[size]}
        ${badgeStyles[type] || 'bg-gray-200 text-gray-600'}
      `}
    >
      {badgeLabels[type] || type}
    </span>
  );
}

export function BadgeGroup({ badges, size = 'sm' }) {
  if (!badges || badges.length === 0) return null;
  
  return (
    <div className="flex items-center gap-1">
      {badges.map((badge) => (
        <Badge key={badge} type={badge} size={size} />
      ))}
    </div>
  );
}
