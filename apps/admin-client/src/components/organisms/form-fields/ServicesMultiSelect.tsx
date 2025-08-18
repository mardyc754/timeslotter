import type { BasicServiceData } from '@timeslotter/validation-schemas/api/services';
import clsx from 'clsx';

import { MultiSelect } from '@/components/molecules/dropdowns/MultiSelect';

interface ChangeEmployeeDataFormProps {
  allServices: BasicServiceData[];
  checkboxGroupsDirection?: 'row' | 'column';
  showHeader?: boolean;
  name?: string;
}

export const ServicesMultiSelect = ({
  allServices,
  showHeader = false,
  name = 'employeeServices'
}: ChangeEmployeeDataFormProps) => {
  const primaryServices = allServices.filter((service) => service.isPrimary);
  const secondaryServices = allServices.filter((service) => !service.isPrimary);

  return (
    <div className="flex flex-col space-y-4">
      {showHeader && <p className="font-emphasize text-lg">Services</p>}
      <div
        className={clsx(
          'grid gap-4 lg:grid-cols-2 lg:flex-row lg:gap-0 lg:space-x-12'
        )}
      >
        <MultiSelect
          caption="Primary services"
          name={`${name}.primaryServices`}
          options={primaryServices.map((service) => ({
            value: service.id,
            label: service.name
          }))}
        />
        <MultiSelect
          caption="Secondary services"
          name={`${name}.secondaryServices`}
          options={secondaryServices.map((service) => ({
            value: service.id,
            label: service.name
          }))}
        />
      </div>
    </div>
  );
};
