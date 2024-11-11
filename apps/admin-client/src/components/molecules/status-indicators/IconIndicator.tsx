import clsx from 'clsx';
import { CircleCheck, CircleX } from 'lucide-react';

const iconIndicatorVariantData = {
  success: { color: 'text-green-500', icon: CircleCheck },
  error: { color: 'text-red-500', icon: CircleX }
};

const iconSizeData = {
  small: 'text-7xl',
  medium: 'text-8xl',
  large: 'text-9xl'
};

interface IconIndicatorProps {
  variant: keyof typeof iconIndicatorVariantData;
  size?: keyof typeof iconSizeData;
  caption?: string;
}

const IconIndicator = ({
  variant,
  caption,
  size = 'medium'
}: IconIndicatorProps) => {
  const { color, icon: Icon } = iconIndicatorVariantData[variant];

  return (
    <div
      className={clsx(
        'flex flex-col items-center justify-center',
        caption && 'space-y-4'
      )}
    >
      <Icon className={clsx(iconSizeData[size], color)} />
      {caption && <p>{caption}</p>}
    </div>
  );
};

export default IconIndicator;
