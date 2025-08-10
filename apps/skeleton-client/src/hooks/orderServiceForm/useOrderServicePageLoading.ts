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

  const { initializeWithNewServiceId, onChangeFrequency, onChangeAddressData } =
    useOrderServiceFormStore(
      useShallow((state) => ({
        initializeWithNewServiceId: state.initializeWithNewServiceId,
        onChangeFrequency: state.onChangeFrequency,
        onChangeAddressData: state.onChangeAddressData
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

  useEffect(() => {
    if (data?.frequencies?.length == 1 && currentStep === 1) {
      onChangeFrequency(data.frequencies[0]!.value, data.frequencies);
    }
  }, [data?.frequencies, onChangeFrequency, currentStep]);

  return { serviceIdChecked };
};
