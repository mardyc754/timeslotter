import { useContactDetailsForm } from './useContactDetailsForm';
import { useOrderServiceFormNavigation } from './useOrderServiceFormNavigation';
import { useOrderServiceFormSubmit } from './useOrderServiceFormSubmit';

type OrderServiceFormSubmitProps = {
  createReservationOnSubmit?: boolean;
};

export const useContactDetailsFormSubmit = ({
  createReservationOnSubmit = false
}: OrderServiceFormSubmitProps) => {
  const { onChangeStep } = useOrderServiceFormNavigation();

  const { onSubmit: createReservation } = useOrderServiceFormSubmit({
    onSuccess: () => {
      onChangeStep(3);
    }
  });

  const {
    methods,
    errors,
    onSubmit: validateContactDetailsData
  } = useContactDetailsForm({
    onSuccess: () => (!createReservationOnSubmit ? onChangeStep(3) : undefined),
    createReservation: createReservationOnSubmit ? createReservation : undefined
  });

  return { validateContactDetailsData, methods, errors };
};
