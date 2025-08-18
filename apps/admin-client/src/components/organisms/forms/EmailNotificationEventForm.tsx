'use client';

import { EmailPreview, getEmailPreview } from '@timeslotter/email-templates';
import { type FullCompany } from '@timeslotter/validation-schemas/api/company';
import { type NotificationEvent } from '@timeslotter/validation-schemas/api/emailNotification';
import {
  type EmailNotificationEventData,
  emailNotificationEventResolver
} from '@timeslotter/validation-schemas/forms/email';
import { useForm } from 'react-hook-form';

import { useChangeEmailNotificationMutation } from '@/hooks/email-notifcation/emailNotificationMutations';

import { Button } from '@/components/atoms/buttons/Button';
import { FormCheckbox } from '@/components/atoms/forms/FormCheckbox';
import { Textfield } from '@/components/molecules/form-fields/Textfield';

import { FormWrapper } from '../wrappers/FormWrapper';

type EmailNotificationEventProps = {
  companyData: FullCompany;
  notificationEventName: NotificationEvent['name'];
  emailNotificationData?: EmailNotificationEventData;
  notificationEventId: NotificationEvent['id'];
};

export const EmailNotificationEventForm = ({
  emailNotificationData,
  companyData,
  notificationEventName,
  notificationEventId
}: EmailNotificationEventProps) => {
  const methods = useForm<EmailNotificationEventData>({
    resolver: emailNotificationEventResolver,
    defaultValues: { ...emailNotificationData, notificationEventId }
  });

  const {
    handleSubmit,
    formState: { errors }
  } = methods;

  const mutation = useChangeEmailNotificationMutation({
    tenantId: companyData.subdomain,
    notificationEventId: notificationEventId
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
        <div className="col-span-2 mb-8 flex flex-col justify-center">
          <p className="font-semibold">Email preview</p>
          <EmailPreview
            className="max-h-[400px] w-full overflow-auto"
            emailURLPromise={getEmailPreview(notificationEventName)}
          />
        </div>
        <div className="col-span-2 flex justify-end">
          <Button type="submit">Save</Button>
        </div>
      </div>
    </FormWrapper>
  );
};
