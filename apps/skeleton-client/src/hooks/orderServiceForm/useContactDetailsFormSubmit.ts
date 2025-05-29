import { useContactDetailsForm } from './useContactDetailsForm';
import { useOrderServiceFormNavigation } from './useOrderServiceFormNavigation';
import { useOrderServiceFormSubmit } from './useOrderServiceFormSubmit';

type OrderServiceFormSubmitProps = {
  createReservationOnSubmit?: boolean;
};

export const useContactDetailsFormSubmit = ({
  createReservationOnSubmit = false
}: OrderServiceFormSubmitProps) => {
  const { onSubmit: createReservation } = useOrderServiceFormSubmit({
    onSuccess: () => {
      onChangeStep(3);
    }
  });

  const { onChangeStep } = useOrderServiceFormNavigation();
  const {
    methods,
    errors,
    onSubmit: validateContactDetailsData
  } = useContactDetailsForm({
    onSuccess: () =>
      createReservationOnSubmit ? createReservation() : onChangeStep(3)
  });

  return { validateContactDetailsData, methods, errors };
};
