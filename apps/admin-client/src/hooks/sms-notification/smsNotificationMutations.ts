import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { smsNotificationEvent } from '@/constants/queryKeys';

import { ResponseError } from '@/api/errors/ResponseError';
import { changeSmsNotificationConfig } from '@/api/smsNotification';

import { FullCompany } from '@/schemas/api/company';
import { NotificationEvent } from '@/schemas/api/emailNotification';
import { BackendBasicErrorData } from '@/schemas/common';
import { SmsNotificationData } from '@/schemas/forms/sms';

type ChangeSmsNotificationMutationOptions = {
  companyId: FullCompany['id'];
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
      changeSmsNotificationConfig(companyId, notificationEventId, data),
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
