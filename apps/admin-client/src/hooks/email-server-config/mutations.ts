import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { company } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { changeEmailServerConfig } from '@/api/emailNotification';
import { ResponseError } from '@/api/errors/ResponseError';

import { FullCompany } from '@/schemas/api/company';
import { EmailServerConfig } from '@/schemas/api/emailNotification';
import { BackendBasicErrorData } from '@/schemas/common';
import {
  EmailServerData,
  emailServerDataResolver
} from '@/schemas/forms/email';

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
