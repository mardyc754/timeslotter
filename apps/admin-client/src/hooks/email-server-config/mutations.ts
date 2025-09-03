import { useMutation, useQueryClient } from '@tanstack/react-query';
import { type FullCompany } from '@timeslotter/validation-schemas/api/company';
import { type EmailServerConfig } from '@timeslotter/validation-schemas/api/emailNotification';
import { type BackendBasicErrorData } from '@timeslotter/validation-schemas/common';
import {
  type EmailServerData,
  emailServerDataResolver
} from '@timeslotter/validation-schemas/forms/email';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { company } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { changeEmailServerConfig } from '@/api/emailNotification';
import { type ResponseError } from '@/api/errors/ResponseError';

type ChangeEmailServerConfigFormProps = {
  companyData: FullCompany;
};

export const useChangeEmailServerConfig = ({
  companyData
}: ChangeEmailServerConfigFormProps) => {
  const queryClient = useQueryClient();

  const methods = useForm<EmailServerData>({
    defaultValues: {
      ...companyData.emailServerConfig
    },
    resolver: emailServerDataResolver
  });

  const {
    handleSubmit,
    formState: { errors }
  } = methods;

  const mutation = useMutation<
    EmailServerConfig,
    ResponseError<BackendBasicErrorData>,
    EmailServerData
  >({
    mutationFn: (data: EmailServerData) =>
      clientRequestHandler().handle(
        changeEmailServerConfig(companyData.id, data)
      ),
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: company.all
          });
          // router.refresh();
        })(),
        {
          loading: 'Changing email server settings...',
          success: 'Email server settings changed successfully',
          error: 'Failed to change email server settings'
        }
      );
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  const onSubmit = handleSubmit((data, e) => {
    e?.preventDefault();
    mutation.mutate(data);
  });

  return {
    methods,
    errors,
    onSubmit
  };
};
