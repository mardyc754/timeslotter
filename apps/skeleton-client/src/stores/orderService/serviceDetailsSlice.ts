import { omit } from 'lodash';
import { type StateCreator } from 'zustand';

import type { Frequency } from '@timeslotter/validation-schemas/api/frequency';
import type {
  BasicServiceData,
  BasicServiceWithDefaultPrice,
  OrderedService,
  Service,
  ServiceExtraRequirement
} from '@timeslotter/validation-schemas/api/services';
import type {
  EmployeeAvailabilityData,
  OrderServiceInputData,
  Timeslot
} from '@timeslotter/validation-schemas/forms/orderService';

import { timeslotsIntersection } from '@/utils/serviceUtils';

import type { ValidDate } from '@/types/forms';

import {
  advanceByMinutes,
  getTimeSlot,
  mergeDayDateAndHourDate
} from '@timeslotter/date-utils';

import {
  assignEmployeesToServices,
  calculateServiceNumberOfUnits,
  calculateVisitCostAndDuration,
  createOrUpdateOrderedService,
  isEmployeeAvailableInAGivenDay,
  resetAssignedEmployees
} from './utils';

type StoredDate = ValidDate | string;

interface ServiceDetailsSliceData {
  totalCost: number;
  durationInMinutes: number;
  // includeDetergents: boolean;
  // detergentsCost: number;
  // dates coming from the local storage are stored as ISO strings
  // in order not to mix the Date and string types together,
  // we convert the ISO strings to Date objects
  startDate: StoredDate;
  hourDate: StoredDate;
  serviceExtraRequirements: ServiceExtraRequirement[];
  orderedServices: (OrderedService | undefined)[];
  frequencyDisplayData: Frequency | null;
}

const initialServiceDetailsFormData = {
  numberOfUnits: 0,
  serviceExtraRequirements: [] as ServiceExtraRequirement[],
  // includeDetergents: false,
  frequency: null,
  startDate: null,
  hourDate: null,
  extraServices: [] as (number | undefined)[]
} as const;

export interface ServiceDetailsSlice extends ServiceDetailsSliceData {
  availableEmployees: EmployeeAvailabilityData[];
  isReservationAvailable: boolean;
  onChangeServiceExtraRequirements: (
    requirement: ServiceExtraRequirement,
    checked: boolean
  ) => void;
  onChangeServiceNumberOfUnits: (
    numberOfUnits: number,
    isMainService: boolean,
    serviceData: BasicServiceWithDefaultPrice,
    positionOnList: number
  ) => void;
  // onChangeDetergentsCost: (detergentsCost: number) => void;
  onChangeStartDate: (startDate: ValidDate) => void;
  onChangeHourDate: (hourDate: ValidDate) => void;
  fullStartDate: () => StoredDate;
  getServiceById: (id: BasicServiceData['id']) => OrderedService | undefined;
  removeService: (id: BasicServiceData['id']) => void;
  onChangeFrequency: (
    frequency: Frequency['id'],
    availableFrequencies: Frequency[]
  ) => void;
  endDate: () => ValidDate;
  getInitialServiceDetailsFormData: (service: Service) => OrderServiceInputData;
  getOrderedServicesIds: () => Array<Service['id']>;
  resetServiceDetailsData: () => void;
  setAvailableEmployees: (employees: EmployeeAvailabilityData[]) => void;
  getAvailableEmployeesForService: (
    serviceId: Service['id']
  ) => EmployeeAvailabilityData[];
  canAddMoreServices: (busyHours: Timeslot[]) => boolean;
  getAssignedEmployees: () => EmployeeAvailabilityData[];
  getCalculatedDiscount: () => number;
}

const checkReservationAvailability = (
  startDate: StoredDate,
  hourDate: StoredDate,
  orderedServices: (OrderedService | undefined)[],
  employees: EmployeeAvailabilityData[]
) => {
  return (
    !!startDate &&
    !!hourDate &&
    orderedServices
      .filter((service) => !!service)
      .every(
        (service) =>
          !!service?.visitParts.every((visitPart) => {
            return (
              visitPart.employeeId !== undefined &&
              isEmployeeAvailableInAGivenDay(
                visitPart.employeeId,
                employees,
                orderedServices,
                new Date(startDate)
              )
            );
          })
      )
  );
};

export const initialServiceDetailsState = {
  ...omit(initialServiceDetailsFormData, ['extraServices']),
  totalCost: 0,
  durationInMinutes: 0,
  orderedServices: [],
  frequencyDisplayData: null
};

export const createServiceDetailsSlice: StateCreator<ServiceDetailsSlice> = (
  set,
  get
) => ({
  ...initialServiceDetailsState,
  availableEmployees: [],
  isReservationAvailable: false,
  onChangeServiceExtraRequirements: (requirement, checked) => {
    // console.log('requirement', requirement, 'checked', checked);
    set(() => ({
      serviceExtraRequirements: checked
        ? [...get().serviceExtraRequirements, requirement]
        : get().serviceExtraRequirements.filter((id) => id !== requirement),
      totalCost: checked
        ? get().totalCost + (requirement.price ?? 0)
        : get().totalCost - (requirement.price ?? 0)
    }));
  },
  onChangeServiceNumberOfUnits: (
    numberOfUnits,
    isMainService,
    serviceData,
    positionOnList
  ) => {
    set((state) => {
      let newServices = createOrUpdateOrderedService(
        serviceData,
        state.orderedServices,
        isMainService,
        numberOfUnits,
        positionOnList
      );

      if (!serviceData.unit) {
        newServices[positionOnList] = {
          ...serviceData,
          isMainServiceForReservation: isMainService,
          visitParts: []
        };
      }

      const fullDate = get().fullStartDate();

      if (fullDate) {
        newServices = assignEmployeesToServices(
          state.availableEmployees,
          newServices,
          new Date(fullDate)
        );
      }

      return {
        orderedServices: newServices,
        ...calculateVisitCostAndDuration(
          newServices,
          get().serviceExtraRequirements
        ),
        isReservationAvailable: checkReservationAvailability(
          state.startDate,
          state.hourDate,
          newServices,
          state.availableEmployees
        )
      };
    });
  },
  removeService: (id) => {
    set((state) => {
      const oldServiceIndex = state.orderedServices.findIndex(
        (service) => service?.id === id
      );

      const newServices = [...state.orderedServices];

      newServices[oldServiceIndex] = undefined;

      return {
        orderedServices: newServices
      };
    });
  },
  getServiceById: (id) =>
    get().orderedServices.find((service) => id === service?.id),
  endDate: () => {
    const fullStartDate = get().fullStartDate();

    return fullStartDate
      ? advanceByMinutes(fullStartDate as Date, get().durationInMinutes)
      : null;
  },
  fullStartDate: () => {
    const startDate = get().startDate;
    const hourDate = get().hourDate;

    if (!startDate && !hourDate) {
      return null;
    }

    if (!startDate) {
      return hourDate;
    }

    if (!hourDate) {
      return startDate;
    }

    return mergeDayDateAndHourDate(new Date(startDate), new Date(hourDate));
  },
  onChangeFrequency: (newFrequency, availableFrequencies) => {
    set((state) => {
      const frequencyDisplayData =
        availableFrequencies.length > 1
          ? availableFrequencies.find(
              (frequency) => newFrequency === frequency.id
            )
          : (availableFrequencies[0] ?? null);
      return {
        frequencyDisplayData: frequencyDisplayData,
        hourDate: null,
        orderedServices: resetAssignedEmployees(state.orderedServices),
        isReservationAvailable: checkReservationAvailability(
          state.startDate,
          null,
          state.orderedServices,
          state.availableEmployees
        )
      };
    });
  },
  onChangeStartDate: (startDate) => {
    set((state) => {
      return {
        startDate,
        hourDate: null,
        orderedServices: resetAssignedEmployees(state.orderedServices),
        isReservationAvailable: checkReservationAvailability(
          startDate,
          null,
          state.orderedServices,
          state.availableEmployees
        )
      };
    });
  },
  onChangeHourDate: (hourDate) => {
    set((state) => {
      const fullDate = get().fullStartDate();

      const newOrderedServices =
        state.startDate && hourDate && fullDate
          ? assignEmployeesToServices(
              state.availableEmployees,
              state.orderedServices,
              mergeDayDateAndHourDate(
                new Date(state.startDate),
                new Date(hourDate)
              )
            )
          : resetAssignedEmployees(state.orderedServices);

      return {
        hourDate,
        isReservationAvailable: checkReservationAvailability(
          state.startDate,
          hourDate,
          newOrderedServices,
          state.availableEmployees
        ),
        orderedServices: newOrderedServices
      };
    });
  },
  getInitialServiceDetailsFormData: (service) => {
    const {
      orderedServices,
      frequencyDisplayData,
      startDate,
      hourDate,
      serviceExtraRequirements,
      // includeDetergents,
      // detergentsCost,
      totalCost
    } = get();

    return {
      serviceExtraRequirements,
      numberOfUnits: calculateServiceNumberOfUnits(
        orderedServices.find((service) => service?.isMainServiceForReservation)
      ),
      frequency:
        service.frequencies.length > 1
          ? (frequencyDisplayData?.id ?? null)
          : (service.frequencies[0]?.id ?? null),
      startDate: startDate ? new Date(startDate) : null,
      hourDate: hourDate ? new Date(hourDate) : null,
      extraServices:
        orderedServices.map((service) =>
          !service ? service : calculateServiceNumberOfUnits(service)
        ) ?? [],
      totalCost
      // includeDetergents
      // detergentsCost: includeDetergents ? detergentsCost : 0
    };
  },
  resetServiceDetailsData: () => {
    set({
      ...initialServiceDetailsState
    });
  },
  getOrderedServicesIds: () =>
    get()
      .orderedServices.filter((service) => !!service)
      .map((service) => service.id),
  setAvailableEmployees: (employees) => {
    set(() => ({ availableEmployees: employees }));
  },
  getAvailableEmployeesForService: (serviceId) =>
    get().availableEmployees.filter((employee) =>
      employee.services.includes(serviceId)
    ),
  canAddMoreServices: (busyHours) => {
    const { startDate, hourDate } = get();

    if (!startDate || !hourDate) {
      return true;
    }

    const fullStartDate = mergeDayDateAndHourDate(
      new Date(startDate),
      new Date(hourDate)
    );

    if (!fullStartDate) {
      return false;
    }

    const duration = get().durationInMinutes;
    const timeslot = getTimeSlot(fullStartDate, duration);

    return timeslotsIntersection([busyHours, [timeslot]]).length === 0;
  },
  getAssignedEmployees: () => {
    const { orderedServices, availableEmployees } = get();

    const nonEmptyVisitParts = orderedServices.flatMap((service) =>
      service?.visitParts.filter((visitPart) => visitPart.numberOfUnits > 0)
    );

    const employeesInVisitPart = Array.from(
      new Set(nonEmptyVisitParts.map((visitPart) => visitPart?.employeeId))
    ).filter((employeeId) => employeeId !== undefined);

    const assignedEmployees = availableEmployees.filter((employee) =>
      employeesInVisitPart.includes(employee.id)
    );

    return assignedEmployees;
  },
  getCalculatedDiscount: () => {
    const { totalCost, frequencyDisplayData } = get();

    const frequencyDiscount =
      (frequencyDisplayData?.discountPercentage ?? 0) / 100;

    return totalCost * frequencyDiscount;
  }
});
