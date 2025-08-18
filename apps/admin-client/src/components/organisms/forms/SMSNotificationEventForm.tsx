'use client';

import { type FullCompany } from '@timeslotter/validation-schemas/api/company';
import { type NotificationEvent } from '@timeslotter/validation-schemas/api/emailNotification';
import {
  type SmsNotificationData,
  smsNotificationEventResolver
} from '@timeslotter/validation-schemas/forms/sms';
import { useForm } from 'react-hook-form';

import { useChangeSmsNotificationMutation } from '@/hooks/sms-notification/smsNotificationMutations';

import { Button } from '@/components/atoms/buttons/Button';
import { FormCheckbox } from '@/components/atoms/forms/FormCheckbox';
import { SMSBodyTextArea } from '@/components/molecules/form-fields/SMSBodyTextArea';

import { filterSmsParametersByNotificationEventType } from '@/utils/smsUtils';

import { FormWrapper } from '../wrappers/FormWrapper';

type SMSNotificationEventProps = {
  companyData: FullCompany;
  notificationEventId: NotificationEvent['id'];
  notificationEventName: NotificationEvent['name'];
  smsNotificationData?: SmsNotificationData;
};

export const SMSNotificationEventForm = ({
  companyData,
  notificationEventId,
  smsNotificationData,
  notificationEventName
}: SMSNotificationEventProps) => {
  const methods = useForm<SmsNotificationData>({
    resolver: smsNotificationEventResolver,
    defaultValues: {
      notificationEventId,
      ...smsNotificationData
    }
  });

  const {
    handleSubmit,
    formState: { errors },
    getValues,
    setValue
  } = methods;

  const mutation = useChangeSmsNotificationMutation({
    tenantId: companyData.subdomain,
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
        <SMSBodyTextArea
          wrapperProps="col-span-2"
          label="SMS body"
          className="h-48"
          name="body"
          placeholder="SMS body"
          errorLabel={errors.body?.message}
          buttonData={Object.entries(
            filterSmsParametersByNotificationEventType(notificationEventName)
          ).map(([key, value]) => ({
            label: value,
            onClick: () => {
              const currentValue = getValues('body');
              const newValue = `${currentValue} {{${key}}}`;
              setValue('body', newValue);
            }
          }))}
        />
        <div className="col-span-2 flex justify-end">
          <Button type="submit">Save</Button>
        </div>
      </div>
    </FormWrapper>
  );
};
