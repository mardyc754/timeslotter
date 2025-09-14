import { cn } from '@/lib/shadcn';

type SummaryTypographyProps = {
  label: string;
  value: string;
  originalValue: string;
  discountValue: string;
  discountPercentage?: number;
  size?: 'medium' | 'large';
  className?: string;
  initialPriceLabel: string;
};

export const SummaryTypographyWithDiscount = ({
  label,
  value,
  originalValue,
  discountValue,
  discountPercentage,
  initialPriceLabel,
  size = 'medium'
}: SummaryTypographyProps) => {
  const sizeMap = new Map([
    [
      'medium',
      {
        textClasses: 'text-xl',
        wrapperClasses: 'mt-2 py-2',
        discountPercentageClasses: 'text-lg'
      }
    ],
    [
      'large',
      {
        textClasses: 'text-3xl',
        wrapperClasses: 'py-6',
        discountPercentageClasses: 'text-xl'
      }
    ]
  ]);

  const sizeClass = sizeMap.get(size);

  return (
    <>
      <div className={cn('border-t-2', sizeClass?.wrapperClasses)}>
        <p
          className={cn(
            'flex justify-between text-2xl',
            sizeClass?.textClasses
          )}
        >
          {initialPriceLabel}
          <span className={`text-accent-foreground font-semibold`}>
            {originalValue}
          </span>
        </p>
        <p
          className={cn(
            'text-secondary-foreground flex items-baseline justify-between font-light',
            sizeClass?.discountPercentageClasses
          )}
        >
          <span>{`${discountPercentage}% Discount`}</span>
          <span className="font-normal">{`-${discountValue}`}</span>
        </p>
      </div>
      <div className={`border-t-4 ${sizeClass?.wrapperClasses}`}>
        <p
          className={`flex justify-between text-2xl ${sizeClass?.textClasses}`}
        >
          {label}
          <span className={`text-accent-foreground font-semibold`}>
            {value}
          </span>
        </p>
      </div>
    </>
  );
};
