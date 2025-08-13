'use client';

import { weekdayNumberToName } from '@timeslotter/date-utils/constants';
import type { Company } from '@timeslotter/validation-schemas/api/company';

import { useChangeBookingRules } from '@/hooks/bookingRules/mutations';

import { FormCheckbox } from '@/components/atoms/forms/FormCheckbox';
import { MultiSelect } from '@/components/molecules/dropdowns/MultiSelect';
import { Textfield } from '@/components/molecules/form-fields/Textfield';

import { FormCard } from '../layout/FormCard';

type BookingRulesFormProps = {
  companyData: Company;
};

export const BookingRulesForm = ({ companyData }: BookingRulesFormProps) => {
  const { methods, errors, onSubmit } = useChangeBookingRules({
    companyData
  });

  return (
    <FormCard
      formId="bookingRulesForm"
      cardTitle="Change Booking Rules"
      methods={methods}
      onSubmit={onSubmit}
    >
      <Textfield
        type="number"
        name="availableSlotOffset"
        label="Available slot offset (minutes)"
        min={1}
        max={120}
        step={1}
        required
        errorLabel={errors.availableSlotOffset?.message}
      />
      <Textfield
        type="number"
        name="minGapBetweenVisits"
        label="Minimum gap between visits (minutes)"
        min={1}
        max={120}
        step={1}
        required
        errorLabel={errors.minGapBetweenVisits?.message}
      />
      <Textfield
        type="time"
        name="workingFrom"
        label="Working from"
        required
        errorLabel={errors.workingFrom?.message}
      />
      <Textfield
        type="time"
        name="workingTo"
        label="Working to"
        required
        errorLabel={errors.workingTo?.message}
      />
      <Textfield
        type="number"
        name="hoursWithoutFreeCancellation"
        label="Hours without free cancellation"
        required
        errorLabel={errors.hoursWithoutFreeCancellation?.message}
      />
      <Textfield
        type="number"
        name="percentageToPayOnCancellation"
        label="Percentage to pay on cancellation"
        min={1}
        max={100}
        step={1}
        required
        errorLabel={errors.percentageToPayOnCancellation?.message}
      />
      <Textfield
        type="number"
        name="maximumBookingDaysAhead"
        label="Maximum booking days ahead"
        min={1}
        max={365}
        step={1}
        required
        errorLabel={errors.maximumBookingDaysAhead?.message}
      />
      <MultiSelect
        caption="Select free weekdays"
        name="freeWeekdays"
        options={Array.from(
          weekdayNumberToName.entries().map(([key, value]) => ({
            value: key,
            label: value
          }))
        )}
      />
      <FormCheckbox name="addressRequired" caption="Require address" />
    </FormCard>
  );
};
