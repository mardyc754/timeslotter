import { VisitDataContext } from '@/providers/VisitDataProvider';
import { use } from 'react';

import { DialogTriggerButton } from '.';
import { CheckoutForm } from '../forms';
import type { DialogTriggerButtonProps } from './DialogTriggerButton';

type PayForVisitDialogProps = Omit<
  DialogTriggerButtonProps,
  'buttonLabel' | 'children'
>;

const PayForVisitDialog = (props: PayForVisitDialogProps) => {
  const { visitData, services } = use(VisitDataContext);

  return (
    <DialogTriggerButton
      {...props}
      className="max-h-[80vh] overflow-y-auto sm:max-w-[60vw]"
      dialogTitle="Pay for the visit"
      buttonLabel="Pay for the visit"
      actions={[
        {
          children: 'Save changes',
          type: 'submit'
        }
      ]}
    >
      {visitData?.reservationId && (
        <CheckoutForm
          reservationId={visitData?.reservationId}
          services={services.map((service) => ({
            ...service,
            visitParts: visitData.visitParts.filter(
              (part) => part.serviceId === service.id
            )
          }))}
        />
      )}
    </DialogTriggerButton>
  );
};

export default PayForVisitDialog;
