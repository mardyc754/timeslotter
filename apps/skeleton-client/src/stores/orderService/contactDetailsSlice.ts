import type { Merge, ValueOf } from 'type-fest';
import { type StateCreator } from 'zustand';

import type { Address } from '@timeslotter/validation-schemas/api/address';
import type {
  ContactDetails,
  ContactDetailsFormData
} from '@timeslotter/validation-schemas/forms/orderService';

export interface ContactDetailsSlice {
  clientData: ContactDetails;
  addressData: Partial<Omit<Address, 'id' | 'city'>> | null;
  extraInfo: string | null;
  onChangeClientData: (
    fieldName: keyof ContactDetails,
    value: ValueOf<typeof fieldName>
  ) => void;
  onChangeAddressData: (
    fieldName: keyof Address,
    value: ValueOf<typeof fieldName>
  ) => void;
  contactDetailsFormData: () => Merge<
    ContactDetailsFormData,
    {
      address: Partial<Omit<Address, 'id' | 'city'>> | null;
    }
  >;
  onChangeExtraInfo: (value: string) => void;
}

export const initialContactDetailsState = {
  clientData: {
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  },
  // addressData: {
  //   street: '',
  //   houseNumber: '',
  //   postCode: ''
  // },
  addressData: null,
  extraInfo: null
};

export const createContactDetailsSlice: StateCreator<ContactDetailsSlice> = (
  set,
  get
) => ({
  ...initialContactDetailsState,
  onChangeClientData: (fieldName, value) => {
    set(() => ({
      clientData: { ...get().clientData, [fieldName]: value }
    }));
  },
  onChangeAddressData: (fieldName, value) => {
    set(() => ({
      addressData: { ...(get().addressData ?? null), [fieldName]: value }
    }));
  },
  contactDetailsFormData: () => ({
    ...get().clientData,
    address: get().addressData,
    extraInfo: get().extraInfo
  }),
  onChangeExtraInfo: (value) => {
    set(() => ({
      extraInfo: value
    }));
  }
});
