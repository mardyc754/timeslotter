import { useEffect, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';

import type { Address } from '@timeslotter/validation-schemas/api/address';
import type { Service } from '@timeslotter/validation-schemas/api/services';

import { useOrderServiceFormStore } from '@/stores/orderService/orderServiceFormStore';

type UseOrderServicePageLoadingProps = {
  data: Service | null;
  currentStep: number;
  companyAddress: Address | null;
  requireAddress?: boolean;
};

export const useOrderServicePageLoading = ({
  data,
  currentStep,
  companyAddress,
  requireAddress = false
}: UseOrderServicePageLoadingProps) => {
  const [serviceIdChecked, setServiceIdChecked] = useState(false);

  const {
    initializeWithNewServiceId,
    onChangeFrequency,
    onChangeAddressData,
    onChangeServiceNumberOfUnits
  } = useOrderServiceFormStore(
    useShallow((state) => ({
      initializeWithNewServiceId: state.initializeWithNewServiceId,
      onChangeFrequency: state.onChangeFrequency,
      onChangeAddressData: state.onChangeAddressData,
      onChangeServiceNumberOfUnits: state.onChangeServiceNumberOfUnits
    }))
  );

  // if address is required, set the city
  // because it is not possible to select it later in the form
  useEffect(() => {
    if (requireAddress && companyAddress) {
      onChangeAddressData('city', companyAddress.city);
    }
  }, [requireAddress, companyAddress]);

  useEffect(() => {
    if (data) {
      initializeWithNewServiceId(data.id);
    }
    setServiceIdChecked(true);
  }, [data?.id, initializeWithNewServiceId, data]);

  // set default frequency if there is only one option and we are on the first step
  useEffect(() => {
    if (data && !data.orderedInUnits) {
      onChangeServiceNumberOfUnits(
        1,
        true,
        data,
        data.secondaryServices?.filter((service) => !!service.unit).length ?? 0
      );
    }

    if (data?.frequencies?.length === 1 && currentStep === 0) {
      onChangeFrequency(data.frequencies[0]!.id, data.frequencies);
    }
  }, [
    data?.frequencies,
    onChangeFrequency,
    currentStep,
    data,
    onChangeServiceNumberOfUnits
  ]);

  return { serviceIdChecked };
};
