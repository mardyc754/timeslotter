import {
  StarRating,
  type StarRatingProps
} from '@/components/molecules/ratings/StarRating';

export type StarRatingWithValueProps = StarRatingProps & {
  starClassName?: string;
  numberOfRatings: number;
};

export const StarRatingWithValue = ({
  rating,
  numberOfRatings,
  size = 24,
  numberOfStars = 5,
  className = '',
  onClickStar
}: StarRatingWithValueProps) => {
  return (
    <div className="flex items-center gap-1">
      <StarRating
        rating={rating}
        size={size}
        numberOfStars={numberOfStars}
        className={className}
        onClickStar={onClickStar}
      />
      <span className="ml">
        {rating.toFixed(1)} / {numberOfStars} ({numberOfRatings}{' '}
        {numberOfRatings === 1 ? 'rating' : 'ratings'})
      </span>
    </div>
  );
};
