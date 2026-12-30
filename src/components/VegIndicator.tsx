interface VegIndicatorProps {
  diet: 'veg' | 'non-veg';
  showLabel?: boolean;
}

export function VegIndicator({ diet, showLabel = true }: VegIndicatorProps) {
  const isVeg = diet === 'veg';
  const strokeColor = isVeg
    ? 'border-[#1F7A3E] dark:border-[#4ADE80]'
    : 'border-[#9B2C2C] dark:border-[#F87171]';
  const dotColor = isVeg
    ? 'bg-[#1F7A3E] dark:bg-[#4ADE80]'
    : 'bg-[#9B2C2C] dark:bg-[#F87171]';
  const textColor = isVeg
    ? 'text-[#1B5E32] dark:text-[#86EFAC]'
    : 'text-[#822727] dark:text-[#FCA5A5]';

  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center w-3.5 h-3.5 border-[1.5px] rounded-[2px] ${strokeColor}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
      </span>
      {showLabel && (
        <span className={`text-xs font-medium ${textColor}`}>
          {isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      )}
    </span>
  );
}
