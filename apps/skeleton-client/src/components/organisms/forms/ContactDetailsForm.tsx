'use client';

import { CompanyContext } from '@/providers/CompanyProvider';
import { use } from 'react';
import { FormProvider } from 'react-hook-form';
import { useShallow } from 'zustand/react/shallow';

import { cn } from '@/lib/shadcn';

import { useOrderServiceFormStore } from '@/stores/orderService/orderServiceFormStore';

import { useAuth } from '@/hooks/auth/useAuth';
import { useContactDetailsFormSubmit } from '@/hooks/orderServiceForm/useContactDetailsFormSubmit';
import { useOrderServiceFormNavigation } from '@/hooks/orderServiceForm/useOrderServiceFormNavigation';

import { Heading3 } from '@/components/atoms/typography/headings/Heading3';
import { PhoneNumberInput } from '@/components/molecules/form-fields/PhoneNumberInput';
import { TextArea } from '@/components/molecules/form-fields/TextArea';
import { Textfield } from '@/components/molecules/form-fields/Textfield';

import { StepButtons } from '../form-fields/StepButtons';

type ContactDetailsFormProps = {
  createReservationOnSubmit?: boolean;
};

export const ContactDetailsForm = ({
  createReservationOnSubmit = false
}: ContactDetailsFormProps) => {
  const { companyData } = use(CompanyContext);

  const { currentUser } = useAuth();
  const { onChangeStep } = useOrderServiceFormNavigation();

  const { validateContactDetailsData, methods, errors } =
    useContactDetailsFormSubmit({
      createReservationOnSubmit
    });

  const { onChangeClientData, onChangeAddressData, onChangeExtraInfo } =
    useOrderServiceFormStore(
      useShallow((state) => ({
        onChangeAddressData: state.onChangeAddressData,
        onChangeClientData: state.onChangeClientData,
        onChangeExtraInfo: state.onChangeExtraInfo
      }))
    );

  return (
    <FormProvider {...methods}>
      <form onSubmit={validateContactDetailsData}>
        <div
          className={cn(
            'grid grid-cols-3 gap-10 py-16 md:grid-cols-8',
            companyData?.bookingRules?.addressRequired
              ? 'grid-rows-1 md:grid-rows-6'
              : 'grid-rows-1 md:grid-rows-3'
          )}
        >
          <Textfield
            wrapperProps="md:col-span-4 row-span-1 col-span-3"
            label="First name"
            name="firstName"
            required
            className="w-full"
            onChange={(value) => {
              onChangeClientData('firstName', value);
            }}
            errorLabel={errors.firstName?.message}
          />
          <Textfield
            wrapperProps="md:col-span-4 row-span-1 col-span-3"
            label="Last name"
            name="lastName"
            required
            className="w-full"
            onChange={(value) => {
              onChangeClientData('lastName', value);
            }}
            errorLabel={errors.lastName?.message}
          />

          <Textfield
            wrapperProps="md:col-span-4 row-span-1 col-span-3"
            label="Email"
            type="email"
            name="email"
            required
            defaultValue={currentUser?.email}
            disabled={!!currentUser?.email}
            className="w-full"
            onChange={(value) => {
              onChangeClientData('email', value);
            }}
            errorLabel={errors.email?.message}
          />
          <PhoneNumberInput
            wrapperProps="md:col-span-4 row-span-1 col-span-3"
            label="Phone number"
            type="tel"
            name="phone"
            required
            className="w-full"
            onChange={(value) => {
              onChangeClientData('phone', value);
            }}
            errorLabel={errors.phone?.message}
          />
          {companyData?.bookingRules?.addressRequired && (
            <>
              <div className="col-span-3 row-span-1 self-end md:col-span-8">
                <Heading3>Address</Heading3>
              </div>
              <Textfield
                required
                wrapperProps="md:col-span-4 row-span-1 col-span-3"
                label="Street"
                name="address.street"
                className="w-full"
                onChange={(value) => {
                  onChangeAddressData('street', value);
                }}
                errorLabel={errors.address?.street?.message}
              />

              <Textfield
                required
                wrapperProps="md:col-span-2 row-span-1 col-span-3"
                label="House number"
                name="address.houseNumber"
                className="w-full"
                onChange={(value) => {
                  onChangeAddressData('houseNumber', value);
                }}
                errorLabel={errors.address?.houseNumber?.message}
              />
              <Textfield
                required
                wrapperProps="md:col-span-2 row-span-1 col-span-3"
                label="Postcode"
                name="address.postCode"
                className="w-full"
                onChange={(value) => {
                  onChangeAddressData('postCode', value);
                }}
                errorLabel={errors.address?.postCode?.message}
              />
            </>
          )}

          <TextArea
            wrapperProps="md:col-span-8 row-span-2 col-span-3"
            className="h-full w-full"
            label="Extra Data"
            // sublabel="Staircase number, floor, intercom code and other information that will help us find you"
            placeholder="Extra data"
            name="extraInfo"
            onChange={(value) => {
              onChangeExtraInfo(value);
            }}
            errorLabel={errors.extraInfo?.message}
          />
        </div>
        <StepButtons currentStep={2} onDecreaseStep={() => onChangeStep(1)} />
      </form>
    </FormProvider>
  );
};
