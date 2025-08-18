import { Star, StarHalf } from 'lucide-react';

import { cn } from '@/lib/shadcn';

export type StarRatingProps = {
  rating: number;
  size?: number;
  numberOfStars?: number;
  className?: string;
};

export const StarRating = ({
  rating,
  size = 24,
  numberOfStars = 5,
  className = ''
}: StarRatingProps) => {
  const numberOfFullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  return (
    <div className={cn('relative flex', className)}>
      <div>
        <div className="flex">
          {Array.from({ length: numberOfStars }, (_, index) => (
            <Star
              size={size}
              key={`background-star-${index}`}
              className={className}
            />
          ))}
        </div>
        <div className="absolute top-0 flex">
          {Array.from(
            {
              length: numberOfFullStars
            },
            (_, index) => (
              <Star
                key={`full-${index}`}
                size={size}
                className={cn('fill-current', className)}
                strokeWidth={0}
              />
            )
          )}
          {hasHalfStar && (
            <StarHalf
              size={size}
              className={cn('fill-current', className)}
              strokeWidth={0}
            />
          )}
        </div>
      </div>
    </div>
  );
};
