'use client';

import { useForm } from 'react-hook-form';

import { Company } from '@/schemas/api/company';
import { NotificationEvent } from '@/schemas/api/emailNotification';
import {
  SmsNotificationData,
  smsNotificationEventResolver
} from '@/schemas/forms/sms';

import { useChangeSmsNotificationMutation } from '@/hooks/sms-notification/smsNotificationMutations';

import { Button } from '@/components/atoms/buttons';
import { FormCheckbox } from '@/components/atoms/forms';
import { TextArea } from '@/components/molecules/form-fields';

import { FormWrapper } from '../wrappers/FormWrapper';

type SMSNotificationEventProps = {
  companyData: Company;
  notificationEventId: NotificationEvent['id'];
};

export const SMSNotificationEventForm = ({
  companyData,
  notificationEventId
}: SMSNotificationEventProps) => {
  const methods = useForm<SmsNotificationData>({
    resolver: smsNotificationEventResolver,
    defaultValues: companyData.smsNotifications.find(
      (event) => event.id === notificationEventId
    )
  });

  const {
    handleSubmit,
    formState: { errors }
  } = methods;

  const mutation = useChangeSmsNotificationMutation({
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
        <TextArea
          wrapperProps="col-span-2"
          label="SMS body"
          className="h-48"
          name="body"
          placeholder="SMS body"
          errorLabel={errors.body?.message}
        />
        <div className="col-span-2 flex justify-end">
          <Button type="submit">Save</Button>
        </div>
      </div>
    </FormWrapper>
  );
};
