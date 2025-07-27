import { useEffect, useMemo } from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { useShallow } from 'zustand/react/shallow';

import {
  type Service,
  type ServiceWithUnit
} from '@timeslotter/validation-schemas/api/services';
import {
  type OrderServiceInputData,
  serviceDetailsResolver
} from '@timeslotter/validation-schemas/forms/orderService';

import { useOrderServiceFormStore } from '@/stores/orderService/orderServiceFormStore';

interface UseServiceDetailsFormProps {
  data: Service;
  submitHandler: SubmitHandler<OrderServiceInputData>;
}

export function useServiceDetailsForm({
  data,
  submitHandler
}: UseServiceDetailsFormProps) {
  const {
    id,
    name,
    unit,
    isPrimary,
    minNumberOfUnitsIfPrimary,
    minCostIfPrimary
  } = data;

  const secondaryServicesWithUnit = useMemo(
    () => data.secondaryServices?.filter((service) => !!service.unit) ?? [],
    [data]
  ) as ServiceWithUnit[];

  const {
    onChangeServiceNumberOfUnits,
    getInitialServiceDetailsFormData,
    getOrderedServicesIds,
    canAddMoreServices,
    totalCost
  } = useOrderServiceFormStore(
    useShallow((state) => ({
      onChangeServiceNumberOfUnits: state.onChangeServiceNumberOfUnits,
      getOrderedServicesIds: state.getOrderedServicesIds,
      getInitialServiceDetailsFormData: state.getInitialServiceDetailsFormData,
      canAddMoreServices: state.canAddMoreServices,
      totalCost: state.totalCost,
      serviceExtraRequirements: state.serviceExtraRequirements
    }))
  );

  const methods = useForm<OrderServiceInputData>({
    defaultValues: getInitialServiceDetailsFormData(),
    resolver: serviceDetailsResolver(
      minNumberOfUnitsIfPrimary,
      minCostIfPrimary
    )
  });

  const {
    handleSubmit,
    formState: { errors }
  } = methods;

  const frequencyData = useMemo(() => data?.frequencies ?? [], [data]);

  // initialize total cost value
  useEffect(() => {
    methods.register('totalCost', { value: totalCost });
    methods.setValue('totalCost', totalCost);
  }, [methods, totalCost]);

  // handle number of units if the service does not have a unit
  // e.g. furniture cleaning
  useEffect(() => {
    if (!unit) {
      methods.register('numberOfUnits', { value: 0 });
      onChangeServiceNumberOfUnits(
        0,
        true,
        { id, name, unit, isPrimary },
        secondaryServicesWithUnit.length
      );
    }
  }, [
    id,
    methods,
    name,
    onChangeServiceNumberOfUnits,
    secondaryServicesWithUnit?.length,
    unit,
    isPrimary
  ]);

  const onSubmit = handleSubmit(submitHandler);

  return {
    methods,
    errors,
    serviceData: {
      id,
      name,
      unit,
      minNumberOfUnitsIfPrimary,
      minCostIfPrimary
    },
    frequencyData,
    secondaryServicesWithUnit,
    orderedServicesIds: getOrderedServicesIds(),
    onSubmit,
    canAddMoreServices
  };
}
