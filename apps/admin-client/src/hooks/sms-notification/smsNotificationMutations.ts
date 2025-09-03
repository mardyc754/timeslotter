import { useMutation, useQueryClient } from '@tanstack/react-query';
import { type NotificationEvent } from '@timeslotter/validation-schemas/api/emailNotification';
import { type BackendBasicErrorData } from '@timeslotter/validation-schemas/common';
import { type SmsNotificationData } from '@timeslotter/validation-schemas/forms/sms';
import toast from 'react-hot-toast';

import { smsNotificationEvent } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import type { ResponseError } from '@/api/errors/ResponseError';
import { changeSmsNotificationConfig } from '@/api/smsNotification';

type ChangeSmsNotificationMutationOptions = {
  companyId: number;
  notificationEventId: NotificationEvent['id'];
};

export const useChangeSmsNotificationMutation = ({
  companyId,
  notificationEventId
}: ChangeSmsNotificationMutationOptions) => {
  const queryClient = useQueryClient();

  return useMutation<
    SmsNotificationData,
    ResponseError<BackendBasicErrorData>,
    SmsNotificationData
  >({
    mutationFn: (data: SmsNotificationData) =>
      clientRequestHandler().handle(
        changeSmsNotificationConfig(companyId, notificationEventId, data)
      ),
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: smsNotificationEvent.find(companyId, notificationEventId)
          });
          // router.refresh();
        })(),
        {
          loading: 'Changing SMS notification config...',
          success: 'SMS notification config changed successfully',
          error: 'Failed to change SMS notification config'
        }
      );
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });
};
