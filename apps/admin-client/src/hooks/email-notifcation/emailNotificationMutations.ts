import { useMutation, useQueryClient } from '@tanstack/react-query';
import { type Company } from '@timeslotter/validation-schemas/api/company';
import { type NotificationEvent } from '@timeslotter/validation-schemas/api/emailNotification';
import { type BackendBasicErrorData } from '@timeslotter/validation-schemas/common';
import { type EmailNotificationEventData } from '@timeslotter/validation-schemas/forms/email';
import toast from 'react-hot-toast';

import { emailNotificationEvent } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { changeEmailNotificationConfig } from '@/api/emailNotification';
import { type ResponseError } from '@/api/errors/ResponseError';

type ChangeEmailNotificationMutationOptions = {
  companyId: Company['id'];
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
      clientRequestHandler().handle(
        changeEmailNotificationConfig(companyId, notificationEventId, data)
      ),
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
