import type { Employee } from '@timeslotter/validation-schemas/api/employee';

import { useAuth } from '@/hooks/auth/useAuth';
import { useEmployeeRatingMutation } from '@/hooks/employee/mutations';

import { UserRole } from '@/types/enums';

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

  const { currentUser } = useAuth();

  return (
    <StarRatingWithValue
      {...props}
      disabled={(currentUser?.role as UserRole) !== UserRole.CLIENT}
      numberOfRatings={numberOfRatings ?? 0}
      rating={rating ?? 0}
      size={30}
      starClassName="text-yellow-500"
      onClickStar={rateEmployee}
    />
  );
};
