import { VisitDataContext } from '@/providers/VisitDataProvider';
import { useRouter } from 'next/navigation';
import { use } from 'react';

import type { BasicServiceData } from '@timeslotter/validation-schemas/api/services';

import { CheckoutForm } from '../forms/CheckoutForm';
import {
  DialogTriggerButton,
  type DialogTriggerButtonProps
} from './DialogTriggerButton';

type PayForVisitDialogProps = Omit<
  DialogTriggerButtonProps,
  'buttonLabel' | 'children'
>;

export const PayForVisitDialog = (props: PayForVisitDialogProps) => {
  const router = useRouter();
  const { visitData, services, stripeCouponId } = use(VisitDataContext);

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
          stripeCouponId={stripeCouponId}
          visits={[
            {
              ...visitData,
              visitParts: visitData.visitParts.map((part) => ({
                ...part,
                service: services.find(
                  (service) => service.id === part.serviceId
                ) as BasicServiceData
              }))
            }
          ]}
          onPaymentProcessComplete={() => {
            router.refresh();
          }}
        />
      )}
    </DialogTriggerButton>
  );
};
