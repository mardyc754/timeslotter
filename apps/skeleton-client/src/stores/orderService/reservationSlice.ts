import type { StateCreator } from 'zustand';

import type { Reservation } from '@/schemas/api/reservation';

export interface ReservationSlice {
  createdReservation: Reservation | null;
  setReservation: (reservation: Reservation | null) => void;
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
