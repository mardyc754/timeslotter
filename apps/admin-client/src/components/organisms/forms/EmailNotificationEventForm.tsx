'use client';

import { useForm } from 'react-hook-form';

import { Company } from '@/schemas/api/company';
import { NotificationEvent } from '@/schemas/api/emailNotification';
import {
  EmailNotificationEventData,
  emailNotificationEventResolver
} from '@/schemas/forms/email';

import { useChangeEmailNotificationMutation } from '@/hooks/email-notifcation/emailNotificationMutations';

import { Button } from '@/components/atoms/buttons';
import { FormCheckbox } from '@/components/atoms/forms';
import { TextArea, Textfield } from '@/components/molecules/form-fields';

import { FormWrapper } from '../wrappers/FormWrapper';

type EmailNotificationEventProps = {
  companyData: Company;
  notificationEventId: NotificationEvent['id'];
};

export const EmailNotificationEventForm = ({
  companyData,
  notificationEventId
}: EmailNotificationEventProps) => {
  const methods = useForm<EmailNotificationEventData>({
    resolver: emailNotificationEventResolver,
    defaultValues: companyData.emailNotifications.find(
      (event) => event.id === notificationEventId
    )
  });

  const {
    handleSubmit,
    formState: { errors }
  } = methods;

  const mutation = useChangeEmailNotificationMutation({
    companyId: companyData.id,
    notificationEventId
  });

  return (
    <FormWrapper
      methods={methods}
      onSubmit={handleSubmit((data, e) => {
        e?.preventDefault();

        mutation.mutate(data);
      })}
    >
      <div className="grid grid-cols-2 items-center">
        <FormCheckbox
          caption="Enable email notification for client"
          name="enabledForClient"
        />
        <FormCheckbox
          caption="Enable email notification for employee"
          name="enabledForEmployee"
        />
        <Textfield
          wrapperProps="col-span-2"
          label="Email subject"
          name="subject"
          placeholder="Email subject"
          errorLabel={errors.subject?.message}
        />
        {/* TODO instead of typing email body manually, add a radio group field for selecting the template of proper appearance
          Or simply display the preview of the email body */}
        {/* <TextArea
          wrapperProps="col-span-2"
          label="Email body"
          className="h-48"
          name="emailBody"
          placeholder="Email body"
          errorLabel={errors.emailBody?.message}
        /> */}
        <div className="col-span-2 flex justify-end">
          <Button type="submit">Save</Button>
        </div>
      </div>
    </FormWrapper>
  );
};
