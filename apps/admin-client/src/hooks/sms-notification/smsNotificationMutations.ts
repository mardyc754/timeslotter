import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { smsNotificationEvent } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { ResponseError } from '@/api/errors/ResponseError';
import { changeSmsNotificationConfig } from '@/api/smsNotification';

import { NotificationEvent } from '@/schemas/api/emailNotification';
import { BackendBasicErrorData } from '@/schemas/common';
import { SmsNotificationData } from '@/schemas/forms/sms';

type ChangeSmsNotificationMutationOptions = {
  tenantId: string;
  notificationEventId: NotificationEvent['id'];
};

export const useChangeSmsNotificationMutation = ({
  tenantId,
  notificationEventId
}: ChangeSmsNotificationMutationOptions) => {
  const queryClient = useQueryClient();

  return useMutation<
    SmsNotificationData,
    ResponseError<BackendBasicErrorData>,
    SmsNotificationData
  >({
    mutationFn: (data: SmsNotificationData) =>
      clientRequestHandler({
        'x-tenant-id': tenantId
      }).handle(changeSmsNotificationConfig(notificationEventId, data)),
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: smsNotificationEvent.find(tenantId, notificationEventId)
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
