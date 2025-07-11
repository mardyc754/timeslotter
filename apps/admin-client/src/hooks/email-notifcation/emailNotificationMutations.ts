import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { emailNotificationEvent } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { changeEmailNotificationConfig } from '@/api/emailNotification';
import { ResponseError } from '@/api/errors/ResponseError';

import { NotificationEvent } from '@/schemas/api/emailNotification';
import { BackendBasicErrorData } from '@/schemas/common';
import { EmailNotificationEventData } from '@/schemas/forms/email';

type ChangeEmailNotificationMutationOptions = {
  tenantId: string;
  notificationEventId: NotificationEvent['id'];
};

export const useChangeEmailNotificationMutation = ({
  tenantId,
  notificationEventId
}: ChangeEmailNotificationMutationOptions) => {
  const queryClient = useQueryClient();

  return useMutation<
    EmailNotificationEventData,
    ResponseError<BackendBasicErrorData>,
    EmailNotificationEventData
  >({
    mutationFn: (data: EmailNotificationEventData) =>
      clientRequestHandler({
        'x-tenant-id': tenantId
      }).handle(changeEmailNotificationConfig(notificationEventId, data)),
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: emailNotificationEvent.find(tenantId, notificationEventId)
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
