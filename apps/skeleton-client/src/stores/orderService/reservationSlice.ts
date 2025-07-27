import type { StateCreator } from 'zustand';

import type { CreatedReservation } from '@timeslotter/validation-schemas/api/reservation';

export interface ReservationSlice {
  createdReservation: CreatedReservation | null;
  setReservation: (reservation: CreatedReservation | null) => void;
  resetReservation: () => void;
}

export const createReservationSlice: StateCreator<ReservationSlice> = (
  set
) => ({
  createdReservation: null,
  setReservation: (reservation) => {
    set(() => ({
      createdReservation: reservation
    }));
  },
  resetReservation: () => {
    set(() => ({
      createdReservation: null
    }));
  }
});
