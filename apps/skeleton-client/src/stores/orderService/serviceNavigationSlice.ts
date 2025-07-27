import { type StateCreator } from 'zustand';

import type { Service } from '@timeslotter/validation-schemas/api/services';

import {
  type ServiceDetailsSlice,
  initialServiceDetailsState
} from './serviceDetailsSlice';

export interface ServiceNavigationSlice {
  currentServiceId: Service['id'] | null;
  initializeWithNewServiceId: (id: Service['id']) => void;
}

export const createServiceNavigationSlice: StateCreator<
  ServiceNavigationSlice & ServiceDetailsSlice,
  [],
  [],
  ServiceNavigationSlice
> = (set, get) => ({
  currentServiceId: null,
  initializeWithNewServiceId: (id) => {
    if (get().currentServiceId === id) return;

    set(() => ({
      currentServiceId: id,
      ...initialServiceDetailsState
    }));
  }
});
