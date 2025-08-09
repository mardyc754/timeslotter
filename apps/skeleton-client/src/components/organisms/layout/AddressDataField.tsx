import type { Address } from '@timeslotter/validation-schemas/api/address';
import type { ContactDetails } from '@timeslotter/validation-schemas/forms/orderService';

type AddressDataFieldProps = {
  data: Omit<Address, 'id' | 'city'> & ContactDetails;
};

export const AddressDataField = ({ data }: AddressDataFieldProps) => {
  const { firstName, lastName, street, houseNumber, postCode, phone } = data;

  return (
    <>
      <p>
        {firstName} {lastName}
      </p>
      <p>
        {street} {houseNumber}
      </p>
      <p>{`${postCode} Kraków`}</p>
      <br />
      <p>Phone: {phone}</p>
    </>
  );
};
