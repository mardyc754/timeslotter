import { useEffect, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';

import type { Service } from '@/schemas/api/services';

import { useOrderServiceFormStore } from '@/stores/orderService/orderServiceFormStore';

type UseOrderServicePageLoadingProps = {
  data: Service | null;
  currentStep: number;
};

export const useOrderServicePageLoading = ({
  data,
  currentStep
}: UseOrderServicePageLoadingProps) => {
  const [serviceIdChecked, setServiceIdChecked] = useState(false);

  const { initializeWithNewServiceId, onChangeCleaningFrequency } =
    useOrderServiceFormStore(
      useShallow((state) => ({
        initializeWithNewServiceId: state.initializeWithNewServiceId,
        onChangeCleaningFrequency: state.onChangeCleaningFrequency
      }))
    );

  useEffect(() => {
    if (data) {
      initializeWithNewServiceId(data.id);
    }
    setServiceIdChecked(true);
  }, [data?.id, initializeWithNewServiceId, data]);

  useEffect(() => {
    if (data?.frequencies?.length == 1 && currentStep === 1) {
      onChangeCleaningFrequency(data.frequencies[0]!.value, data.frequencies);
    }
  }, [data?.frequencies, onChangeCleaningFrequency, currentStep]);

  return { serviceIdChecked };
};
