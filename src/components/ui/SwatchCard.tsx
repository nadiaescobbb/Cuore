interface SwatchCardProps {
  label: string;
  title: string;
  description: string;
  bgColor: string;
  textColor?: string;
  labelColor?: string;
  borderColor?: string;
  colSpanClass?: string;
}

export function SwatchCard({
  label,
  title,
  description,
  bgColor,
  textColor = 'text-[#111111]',
  labelColor = 'text-[#9A0602]',
  borderColor = 'border-[#E8E8E6]',
  colSpanClass = 'md:col-span-3',
}: SwatchCardProps) {
  return (
    <div
      className={`${colSpanClass} ${bgColor} ${textColor} border ${borderColor} p-7 md:p-9 flex flex-col justify-between h-full min-h-[220px] md:min-h-[250px] transition-colors duration-200`}
    >
      <span className={`font-body text-xs font-semibold uppercase tracking-[0.16em] ${labelColor}`}>
        {label}
      </span>
      <div className="mt-4">
        <h3 className={`font-heading text-2xl md:text-3xl font-normal leading-snug ${textColor} mb-3`}>
          {title}
        </h3>
        <p className={`font-body text-sm md:text-base leading-relaxed opacity-90 ${textColor}`}>
          {description}
        </p>
      </div>
    </div>
  );
}
