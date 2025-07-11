import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

import {
  type ContactDetailsSlice,
  createContactDetailsSlice,
  initialContactDetailsState
} from './contactDetailsSlice';
import {
  type ReservationSlice,
  createReservationSlice
} from './reservationSlice';
import {
  type ServiceDetailsSlice,
  createServiceDetailsSlice,
  initialServiceDetailsState
} from './serviceDetailsSlice';
import {
  type ServiceNavigationSlice,
  createServiceNavigationSlice
} from './serviceNavigationSlice';

type OrderServiceFormStoreState = ServiceDetailsSlice &
  ContactDetailsSlice &
  ServiceNavigationSlice &
  ReservationSlice & {
    resetOrderServiceForm: () => void;
  };

export const useOrderServiceFormStore = create<OrderServiceFormStoreState>()(
  devtools(
    persist(
      (set, ...actions) => ({
        ...createServiceDetailsSlice(set, ...actions),
        ...createContactDetailsSlice(set, ...actions),
        ...createServiceNavigationSlice(set, ...actions),
        ...createReservationSlice(set, ...actions),
        resetOrderServiceForm: () => {
          set({
            ...initialServiceDetailsState,
            ...initialContactDetailsState,
            createdReservation: null
          });
        }
      }),
      { name: 'orderServiceFormStore' }
    ),
    { name: 'orderServiceFormStore' }
  )
);
