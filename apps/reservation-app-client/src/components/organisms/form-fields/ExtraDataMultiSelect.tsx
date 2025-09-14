import type { SetNonNullable } from 'type-fest';

import type {
  BasicServiceWithDefaultPrice,
  Service
} from '@timeslotter/validation-schemas/api/services';
import type {
  EmployeeAvailabilityData,
  OrderServiceInputData
} from '@timeslotter/validation-schemas/forms/orderService';

import type { ServiceDetailsSlice } from '@/stores/orderService/serviceDetailsSlice';

import { ExtraDataField } from '@/components/molecules/form-fields/ExtraDataField';

type ExtraDataMultiSelectProps = {
  title: string;
  name: string;
  data: SetNonNullable<BasicServiceWithDefaultPrice, 'unit'>[];
  defaultValues?: OrderServiceInputData['extraServices'];
  className?: string;
  onChangeNumberOfUnits: ServiceDetailsSlice['onChangeServiceNumberOfUnits'];
  serviceAvailabilityGetter?: (
    serviceId: Service['id']
  ) => EmployeeAvailabilityData[];
};

export const ExtraDataMultiSelect = ({
  title,
  name,
  data,
  className = '',
  defaultValues = [],
  serviceAvailabilityGetter,
  onChangeNumberOfUnits
}: ExtraDataMultiSelectProps) => {
  return (
    <div className={`${className}`}>
      <p className={`py-2 text-base`}>{title}</p>
      <div className="flex flex-col space-y-4">
        {data.map((item, index) => (
          <ExtraDataField
            defaultValue={defaultValues[index]}
            name={`${name}.${index}`}
            key={`extra-data-multi-select-${item.id}`}
            data={item}
            onChangeNumberOfUnits={(value: number) =>
              onChangeNumberOfUnits(value, false, item, index)
            }
            disabled={serviceAvailabilityGetter?.(item.id).length === 0}
          />
        ))}
      </div>
    </div>
  );
};
