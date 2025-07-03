import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { company, emailNotificationEvent } from '@/constants/queryKeys';

import { changeEmailNotificationConfig } from '@/api/emailNotification';
import { ResponseError } from '@/api/errors/ResponseError';

import { FullCompany } from '@/schemas/api/company';
import { NotificationEvent } from '@/schemas/api/emailNotification';
import { BackendBasicErrorData } from '@/schemas/common';
import { EmailNotificationEventData } from '@/schemas/forms/email';

type ChangeEmailNotificationMutationOptions = {
  companyId: FullCompany['id'];
  notificationEventId: NotificationEvent['id'];
};

export const useChangeEmailNotificationMutation = ({
  companyId,
  notificationEventId
}: ChangeEmailNotificationMutationOptions) => {
  const queryClient = useQueryClient();

  return useMutation<
    EmailNotificationEventData,
    ResponseError<BackendBasicErrorData>,
    EmailNotificationEventData
  >({
    mutationFn: (data: EmailNotificationEventData) =>
      changeEmailNotificationConfig(companyId, notificationEventId, data), // TODO: make companyId dynamic
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: emailNotificationEvent.find(
              companyId,
              notificationEventId
            )
          });
          // router.refresh();
        })(),
        {
          loading: 'Changing email notification config...',
          success: 'Email notification config changed successfully',
          error: 'Failed to change email notification config'
        }
      );
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });
};
