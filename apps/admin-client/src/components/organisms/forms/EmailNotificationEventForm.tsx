'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { company } from '@/constants/queryKeys';

import { ResponseError } from '@/api/errors/ResponseError';

import { Company } from '@/schemas/api/company';
import { BackendBasicErrorData } from '@/schemas/common';
import {
  EmailServerData,
  emailServerDataResolver
} from '@/schemas/forms/company';

import { FormCheckbox } from '@/components/atoms/forms';
import { Textfield } from '@/components/molecules/form-fields';

import { FormCard } from '../layout/FormCard';
import { FormWrapper } from '../wrappers/FormWrapper';

type EmailNotificationEventProps = {
  companyData: Company;
};

export const EmailNotificationEventForm = ({
  companyData
}: EmailNotificationEventProps) => {
  const queryClient = useQueryClient();
  const methods = useForm();

  // const methods = useForm<EmailServerData>({
  //   defaultValues: {
  //     ...companyData.emailServerConfig
  //   },
  //   resolver: emailServerDataResolver
  // });

  // const {
  //   handleSubmit,
  //   formState: { errors }
  // } = methods;

  // const mutation = useMutation<
  //   EmailServerConfig,
  //   ResponseError<BackendBasicErrorData>,
  //   EmailServerData
  // >({
  //   mutationFn: (data: EmailServerData) =>
  //     changeEmailServerConfig(companyData.id, data), // TODO: make companyId dynamic
  //   onSuccess: () => {
  //     return toast.promise(
  //       (async () => {
  //         await queryClient.invalidateQueries({
  //           queryKey: company.all
  //         });
  //         // router.refresh();
  //       })(),
  //       {
  //         loading: 'Changing email server settings...',
  //         success: 'Email server settings changed successfully',
  //         error: 'Failed to change email server settings'
  //       }
  //     );
  //   },
  //   onError: (error) => {
  //     toast.error(error.message);
  //   }
  // });

  return (
    <FormWrapper
      methods={methods}
      onSubmit={() => {
        // TODO
      }}
    >
      <div className="grid md:grid-cols-2">
        <FormCheckbox
          caption="Enable email notification for client"
          name="enabledForClient"
        />
        <FormCheckbox
          caption="Enable email notification for employee"
          name="enabledForEmployee"
        />
      </div>
    </FormWrapper>
  );
};
