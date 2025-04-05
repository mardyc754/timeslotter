'use client';

import { useForm } from 'react-hook-form';

import { Company } from '@/schemas/api/company';
import { NotificationEvent } from '@/schemas/api/emailNotification';
import { EmailNotificationEventData } from '@/schemas/forms/email';

import { Button } from '@/components/atoms/buttons';
import { FormCheckbox } from '@/components/atoms/forms';
import { TextArea } from '@/components/molecules/form-fields';

import { FormWrapper } from '../wrappers/FormWrapper';

type EmailNotificationEventProps = {
  companyData: Company;
  notificationEventId: NotificationEvent['id'];
};

export const SMSNotificationEventForm = ({
  companyData,
  notificationEventId
}: EmailNotificationEventProps) => {
  const methods = useForm<EmailNotificationEventData>({
    // resolver: emailNotificationEventResolver,
    // defaultValues: companyData.emailNotifications.find(
    //   (event) => event.id === notificationEventId
    // )
  });

  const {
    handleSubmit,
    formState: { errors }
  } = methods;

  // const mutation = useChangeEmailNotificationMutation({
  //   companyId: companyData.id,
  //   notificationEventId
  // });

  return (
    <FormWrapper
      methods={methods}
      onSubmit={handleSubmit((data, e) => {
        // e?.preventDefault();
        // mutation.mutate(data);
      })}
    >
      <div className="grid grid-cols-2 items-center gap-4">
        <FormCheckbox
          caption="Enable SMS notification for client"
          className="col-span-2 md:col-span-1"
          name="enabledForClient"
        />
        <FormCheckbox
          caption="Enable SMS notification for employee"
          className="col-span-2 md:col-span-1"
          name="enabledForEmployee"
        />
        {/* <Textfield
          wrapperProps="col-span-2"
          label="SMS subject"
          name="subject"
          placeholder="Email subject"
          errorLabel={errors.subject?.message}
        /> */}
        <TextArea
          wrapperProps="col-span-2"
          label="SMS body"
          className="h-48"
          name="smsBody"
          placeholder="SMS body"
          errorLabel={errors.emailBody?.message}
        />
        <div className="col-span-2 flex justify-end">
          <Button type="submit">Save</Button>
        </div>
      </div>
    </FormWrapper>
  );
};
