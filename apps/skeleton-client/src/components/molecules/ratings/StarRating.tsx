import { Star, StarHalf } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/lib/shadcn';

export type StarRatingProps = {
  rating: number;
  size?: number;
  numberOfStars?: number;
  className?: string;
  disabled?: boolean;
  onClickStar?: (rating: number) => void;
};

export const StarRating = ({
  rating,
  size = 24,
  numberOfStars = 5,
  className = '',
  disabled = false,
  onClickStar
}: StarRatingProps) => {
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const numberOfFullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  return (
    <div
      className={cn('relative flex', className)}
      onMouseLeave={() => setHoveredStar(null)}
    >
      <div>
        <div className="flex">
          {Array.from({ length: numberOfStars }, (_, index) => (
            <Star
              size={size}
              key={`background-star-${index}`}
              className={className}
              onMouseEnter={() => !disabled && setHoveredStar(index)}
            />
          ))}
        </div>
        <div className="absolute top-0 flex">
          {Array.from(
            {
              length: hoveredStar !== null ? hoveredStar + 1 : numberOfFullStars
            },
            (_, index) => (
              <Star
                key={`full-${index}`}
                size={size}
                className={cn(
                  'fill-current',
                  className,
                  hoveredStar && 'cursor-pointer'
                )}
                strokeWidth={0}
                onMouseEnter={() => !disabled && setHoveredStar(index)}
                onClick={() => !disabled && onClickStar?.(index + 1)}
              />
            )
          )}
          {hoveredStar === null && hasHalfStar && (
            <StarHalf
              size={size}
              className={cn('fill-current', className)}
              strokeWidth={0}
              onMouseEnter={() =>
                !disabled && setHoveredStar(numberOfFullStars)
              }
            />
          )}
        </div>
      </div>
    </div>
  );
};
