import { CompanyContext } from '@/providers/CompanyProvider';
import { use } from 'react';
import type { SetNonNullable } from 'type-fest';
import { useShallow } from 'zustand/react/shallow';

import { EMPTY_DATA_PLACEHOLDER } from '@/constants/primitives';

import type { Address } from '@timeslotter/validation-schemas/api/address';
import type { Service } from '@timeslotter/validation-schemas/api/services';

import { useOrderServiceFormStore } from '@/stores/orderService/orderServiceFormStore';

import type { NullableDate } from '@/types/forms';

import {
  displayDayDateAndHourDate,
  displayTimeInHours
} from '@timeslotter/date-utils';

export const useSummaryData = (data: Service) => {
  const { companyData } = use(CompanyContext);

  const {
    totalCost,
    totalDuration,
    frequency,
    startDate,
    hourDate,
    clientData,
    addressData,
    extraInfo,
    serviceExtraRequirements,
    frequencyDisplayData,
    getCalculatedDiscount,
    getAssignedEmployees
  } = useOrderServiceFormStore(
    useShallow((state) => ({
      totalCost: state.totalCost,
      totalDuration: state.durationInMinutes,
      frequency: state.frequencyDisplayData,
      startDate: state.startDate,
      hourDate: state.hourDate,
      clientData: state.clientData,
      addressData: state.addressData,
      extraInfo: state.extraInfo,
      serviceExtraRequirements: state.serviceExtraRequirements,
      frequencyDisplayData: state.frequencyDisplayData,
      getCalculatedDiscount: state.getCalculatedDiscount,
      getAssignedEmployees: state.getAssignedEmployees
    }))
  );

  const summaryDataMapContent = [
    ['Selected service', `${data.name ?? EMPTY_DATA_PLACEHOLDER}`],
    data.frequencies.length > 1
      ? ['Visit frequency', `${frequency?.name ?? EMPTY_DATA_PLACEHOLDER}`]
      : [],
    ['Visit duration', `${displayTimeInHours(totalDuration)}`],
    [
      frequencyDisplayData?.reoccurrenceType
        ? 'First visit date'
        : 'Visit date',
      `${displayDayDateAndHourDate(
        startDate as NullableDate,
        hourDate as NullableDate
      )}`
    ],
    ['Assigned employees', `${getAssignedEmployees().length}`]
  ].filter((item) => item.length > 0) as [string, string][];

  return {
    discount: getCalculatedDiscount(),
    discountPercentage: frequencyDisplayData?.discountPercentage ?? 0,
    frequencyDisplayData,
    costAfterDiscount: totalCost - getCalculatedDiscount(),
    totalCost,
    extraInfo,
    summaryData: new Map(summaryDataMapContent),
    extraRequirements: serviceExtraRequirements,
    contactDetails: { ...clientData },
    addressData: addressData
      ? ({
          ...addressData,
          city: companyData?.companyAddress?.city ?? ''
        } as SetNonNullable<Omit<Address, 'id'>>)
      : undefined,
    assignedEmployees: getAssignedEmployees()
  };
};
