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
  numberOfStars = 5,
  onClickStar,
  ...props
}: StarRatingWithValueProps) => {
  return (
    <div className="flex items-center gap-1">
      <StarRating
        {...props}
        rating={rating}
        numberOfStars={numberOfStars}
        onClickStar={onClickStar}
      />
      <span>
        {rating.toFixed(1)} / {numberOfStars} ({numberOfRatings}{' '}
        {numberOfRatings === 1 ? 'rating' : 'ratings'})
      </span>
    </div>
  );
};
