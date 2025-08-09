import type { Address } from '@timeslotter/validation-schemas/api/address';

type AddressDataFieldProps = {
  data: Omit<Address, 'id'>;
};

export const AddressDataField = ({ data }: AddressDataFieldProps) => {
  const { street, houseNumber, postCode, city } = data;

  return (
    <>
      <p>
        {street} {houseNumber}
      </p>
      <p>{`${postCode} ${city}`}</p>
    </>
  );
};
