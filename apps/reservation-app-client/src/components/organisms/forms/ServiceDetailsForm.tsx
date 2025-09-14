'use client';

import { CompanyContext } from '@/providers/CompanyProvider';
import { use, useEffect, useState } from 'react';
import { FormProvider } from 'react-hook-form';
import type { SetNonNullable } from 'type-fest';
import { useShallow } from 'zustand/react/shallow';

import { defaultBookingRules } from '@/constants/defaults';

import {
  type BasicServiceWithDefaultPrice,
  type Service
} from '@timeslotter/validation-schemas/api/services';

import { useOrderServiceFormStore } from '@/stores/orderService/orderServiceFormStore';

import { useOrderServiceFormNavigation } from '@/hooks/orderServiceForm/useOrderServiceFormNavigation';
import { useServiceDetailsForm } from '@/hooks/orderServiceForm/useServiceDetailsForm';
import { useServicesBusyHours } from '@/hooks/orderServiceForm/useServicesBusyHours';

import { FormCheckbox } from '@/components/atoms/forms/FormCheckbox';
import { Textfield } from '@/components/molecules/form-fields/Textfield';

import { extractYearAndMonthFromDateToString } from '@timeslotter/date-utils';

import { CalendarWithHours } from '../form-fields/CalendarWithHours';
import { ExtraDataMultiSelect } from '../form-fields/ExtraDataMultiSelect';
import { RadioGroup } from '../form-fields/RadioGroup';
import { StepButtons } from '../form-fields/StepButtons';

interface ServiceDetailsFormProps {
  data: Service;
}

export const ServiceDetailsForm = ({ data }: ServiceDetailsFormProps) => {
  const { companyData } = use(CompanyContext);
  const { unit, id, serviceExtraRequirements, orderedInUnits } = data;
  const { onChangeStep, returnToHomePage } = useOrderServiceFormNavigation();

  const [period, setPeriod] = useState<string | undefined>(undefined);

  const {
    methods,
    errors,
    frequencyData,
    secondaryServicesWithUnit,
    orderedServicesIds,
    onSubmit
  } = useServiceDetailsForm({
    data,
    submitHandler: () => onChangeStep(2)
  });

  const {
    onChangeServiceNumberOfUnits,
    onChangeFrequency,
    onChangeStartDate,
    onChangeHourDate,
    setAvailableEmployees,
    getAvailableEmployeesForService,
    onChangeServiceExtraRequirements,
    isReservationAvailable,
    frequencyDisplayData,
    duration,
    startDate
  } = useOrderServiceFormStore(
    useShallow((state) => ({
      onChangeServiceNumberOfUnits: state.onChangeServiceNumberOfUnits,
      onChangeFrequency: state.onChangeFrequency,
      onChangeStartDate: state.onChangeStartDate,
      onChangeHourDate: state.onChangeHourDate,
      setAvailableEmployees: state.setAvailableEmployees,
      getAvailableEmployeesForService: state.getAvailableEmployeesForService,
      onChangeServiceExtraRequirements: state.onChangeServiceExtraRequirements,
      frequencyDisplayData: state.frequencyDisplayData,
      duration: state.durationInMinutes,
      startDate: state.startDate,
      isReservationAvailable: state.isReservationAvailable
    }))
  );

  useEffect(() => {
    if (startDate) {
      setPeriod(extractYearAndMonthFromDateToString(startDate));
    }
  }, [startDate]);

  // in order to call the query more frequently,
  // we can either disable cache for this query
  // or provide a "day" query param
  const { busyHoursData } = useServicesBusyHours({
    serviceIds:
      orderedServicesIds.length > 0
        ? Array.from(new Set([id, ...orderedServicesIds]))
        : [id],
    period,
    reoccurrence: `${frequencyDisplayData?.reoccurrence ?? '1'}`,
    reoccurrenceType: frequencyDisplayData?.reoccurrenceType ?? undefined
  });

  useEffect(() => {
    if (busyHoursData) {
      setAvailableEmployees([...busyHoursData?.employees]);
    }
  }, [busyHoursData, setAvailableEmployees]);

  const mainSlot =
    unit && orderedInUnits ? (
      <Textfield
        type="number"
        min={0}
        max={500}
        step={1}
        name="numberOfUnits"
        label={unit.fullName}
        errorLabel={errors.numberOfUnits?.message}
        onChange={(value: string) =>
          onChangeServiceNumberOfUnits(
            parseInt(value === '' ? '0' : value),
            true,
            data,
            secondaryServicesWithUnit.length
          )
        }
      />
    ) : secondaryServicesWithUnit.length > 0 &&
      secondaryServicesWithUnit.some((service) => service.orderedInUnits) ? (
      <ExtraDataMultiSelect
        title="Select services"
        defaultValues={methods.watch('extraServices')}
        name="extraServices"
        data={
          secondaryServicesWithUnit.filter(
            (service) => service.unit !== null
          ) as SetNonNullable<BasicServiceWithDefaultPrice, 'unit'>[]
        }
        onChangeNumberOfUnits={onChangeServiceNumberOfUnits}
      />
    ) : null;

  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit}>
        <div className="flex flex-col items-stretch space-y-4 py-16">
          {mainSlot}
          {frequencyData.length > 1 && (
            <RadioGroup
              name="frequency"
              label="Visit frequency"
              optionList={frequencyData.map((frequency) => ({
                ...frequency,
                endSlot: () =>
                  (frequency?.discountPercentage ?? 0) > 0 && (
                    <span className="text-primary text-sm font-bold">
                      {`-${frequency.discountPercentage}%`}
                    </span>
                  )
              }))}
              onChange={onChangeFrequency}
              errorLabel={errors.frequency?.message}
            />
          )}
          <CalendarWithHours
            calendarInputName="startDate"
            hourInputName="hourDate"
            label="Visit start date"
            onChangeDate={onChangeStartDate}
            onChangeHour={onChangeHourDate}
            dateErrorLabel={errors.startDate?.message}
            hourErrorLabel={errors.hourDate?.message}
            busyHours={busyHoursData?.busyHours ?? []}
            currentDuration={duration}
            direction="column"
            disableHourSelection={!busyHoursData?.employees.length}
            bookingRules={companyData?.bookingRules ?? defaultBookingRules}
          />
          {serviceExtraRequirements.length > 0 && (
            <div className="flex flex-col space-y-2">
              <span className="text-sm font-semibold">Extra requirements</span>
              {serviceExtraRequirements.map((requirement) => (
                <FormCheckbox
                  key={`ServiceExtraRequirement_${requirement.id}`}
                  caption={`${requirement.name}${requirement.price ? ` (+${requirement.price.toFixed(2)} PLN)` : ''}`}
                  name={`serviceExtraRequirements.${requirement.id}`}
                  onChange={(newValue) => {
                    onChangeServiceExtraRequirements(requirement, newValue);
                  }}
                >
                  {requirement.name}
                </FormCheckbox>
              ))}
            </div>
          )}
          {secondaryServicesWithUnit.length > 0 && unit && (
            <ExtraDataMultiSelect
              title="Extra services"
              defaultValues={methods.watch('extraServices')}
              name="extraServices"
              data={
                secondaryServicesWithUnit.filter(
                  (service) => service.unit !== null
                ) as SetNonNullable<BasicServiceWithDefaultPrice, 'unit'>[]
              }
              onChangeNumberOfUnits={onChangeServiceNumberOfUnits}
              serviceAvailabilityGetter={getAvailableEmployeesForService}
            />
          )}
        </div>
        <StepButtons
          submitErrorLabel={errors.totalCost?.message}
          currentStep={1}
          onDecreaseStep={returnToHomePage}
          submitButtonDisabled={!isReservationAvailable}
        />
      </form>
    </FormProvider>
  );
};
