import type { Employee } from '@timeslotter/validation-schemas/api/employee';

import { useEmployeeRatingMutation } from '@/hooks/employee/mutations';

import {
  StarRatingWithValue,
  type StarRatingWithValueProps
} from './StarRatingWithValue';

type EmployeeStarRatingProps = StarRatingWithValueProps & {
  employeeId: Employee['id'];
};

export const EmployeeStarRating = ({
  numberOfRatings,
  rating,
  employeeId,
  ...props
}: EmployeeStarRatingProps) => {
  const { rateEmployee } = useEmployeeRatingMutation(employeeId);

  return (
    <StarRatingWithValue
      {...props}
      numberOfRatings={numberOfRatings ?? 0}
      rating={rating ?? 0}
      size={30}
      starClassName="text-yellow-500"
      onClickStar={rateEmployee}
    />
  );
};
