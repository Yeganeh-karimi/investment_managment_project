// components/ui/smart-card.tsx
import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface CardProps<T> {
  data: T;
  mapping: {
    title: keyof T;
    value: keyof T;
    icon?: keyof T;
    unit?: keyof T;
    growth?: keyof T;
    label?: keyof T;
    color?: keyof T;
  };
  renderTitle?: (title: string) => ReactNode;
  renderValue?: (value: T[keyof T], unit?: string) => ReactNode;
  renderFooter?: (data: T) => ReactNode;
  className?: string;
  onClick?: () => void;
}

function getValue<T, K extends keyof T>(
  data: T, 
  key: K | undefined
): T[K] | undefined {
  return key !== undefined ? data[key] : undefined;
}

function isLucideIcon(value: unknown): value is LucideIcon {
  return value !== null && 
         typeof value === 'object' && 
         'displayName' in value && 
         typeof (value as LucideIcon).displayName === 'string';
}


export default function Card<T>({ 
  data, 
  mapping, 
  onClick,
  renderTitle,
  renderValue,
  renderFooter,
  className = ''
}: CardProps<T>) {
  
  const title = String(data[mapping.title]);
  const value = data[mapping.value];
  const unit = getValue(data, mapping.unit) as string | undefined;
  const growth = getValue(data, mapping.growth);
  const label = getValue(data, mapping.label);
  const color = getValue(data, mapping.color);
  
  let IconComponent: LucideIcon | null = null;
  if (mapping.icon) {
    const maybeIcon = data[mapping.icon];
    if (isLucideIcon(maybeIcon)) {
      IconComponent = maybeIcon;
    }
  }

  const hasFooter = growth !== undefined || label !== undefined;

  return (
    <div
      onClick={onClick}
      className={`bg-white p-6 rounded-xl border border-gray-100 shadow-md flex flex-col gap-2 transition-all duration-200 ${
        onClick ? 'cursor-pointer hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]' : ''
      } ${className}`}
    >
      {renderTitle ? (
        renderTitle(title)
      ) : (
        <p className="text-gray-500 text-sm font-bold uppercase tracking-wider">
          {title}
        </p>
      )}

      {renderValue ? (
        renderValue(value, unit)
      ) : (
        <h3 className="text-2xl font-black text-gray-900">
          {String(value)}
          {unit && (
            <span className="text-xs font-medium text-gray-500 mr-1">
              {unit}
            </span>
          )}
        </h3>
      )}

      {renderFooter ? (
        renderFooter(data)
      ) : (
        hasFooter && (
          <div className="flex items-center gap-1.5 mt-2">
            {growth !== undefined && (
              <div className={`flex items-center px-1.5 py-0.5 rounded text-[12px] font-bold ${
                color === 'primary' 
                  ? 'text-primary bg-blue-50' 
                  : 'text-gray-500 bg-gray-100'
              }`}>
                {IconComponent && <IconComponent className="w-3 h-3 ml-0.5" />}
                <span>{String(growth)}</span>
              </div>
            )}
            {label !== undefined && (
              <span className="text-gray-500 text-[12px]">{String(label)}</span>
            )}
          </div>
        )
      )}
    </div>
  );
}