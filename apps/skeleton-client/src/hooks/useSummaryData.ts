import { CompanyContext } from '@/providers/CompanyProvider';
import { use } from 'react';
import type { SetNonNullable } from 'type-fest';
import { useShallow } from 'zustand/react/shallow';

import { EMPTY_DATA_PLACEHOLDER } from '@/constants/primitives';

import type { Address } from '@timeslotter/validation-schemas/api/address';

import { useOrderServiceFormStore } from '@/stores/orderService/orderServiceFormStore';

import type { NullableDate } from '@/types/forms';

import {
  displayDayDateAndHourDate,
  displayTimeInHours
} from '@timeslotter/date-utils';

export const useSummaryData = (serviceName: string) => {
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
      // detergentsCost: state.detergentsCost,
      getAssignedEmployees: state.getAssignedEmployees
    }))
  );

  const summaryData = new Map([
    ['Selected service', `${serviceName}`],
    ['Visit frequency', `${frequency?.name ?? EMPTY_DATA_PLACEHOLDER}`],
    ['Visit duration', `${displayTimeInHours(totalDuration)}`],
    [
      'First visit date',
      `${displayDayDateAndHourDate(
        startDate as NullableDate,
        hourDate as NullableDate
      )}`
    ],
    [
      'Number of assigned employees',
      `${getAssignedEmployees().length ?? EMPTY_DATA_PLACEHOLDER}`
    ]
  ]);

  return {
    discount: getCalculatedDiscount(),
    discountPercentage: frequencyDisplayData?.discountPercentage ?? 0,
    costAfterDiscount: totalCost - getCalculatedDiscount(),
    totalCost,
    extraInfo,
    summaryData,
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
