import type { BasicServiceData } from '@timeslotter/validation-schemas/api/services';
import clsx from 'clsx';
import { useFormContext } from 'react-hook-form';

import { MultiSelect } from '@/components/molecules/dropdowns/MultiSelect';

interface ChangeEmployeeDataFormProps {
  allServices: BasicServiceData[];
  defaultServices?: BasicServiceData[];
  checkboxGroupsDirection?: 'row' | 'column';
  showHeader?: boolean;
  name?: string;
}

export const ServicesMultiSelect = ({
  allServices,
  defaultServices = [],
  showHeader = false,
  name = 'employeeServices'
}: ChangeEmployeeDataFormProps) => {
  const primaryServices = allServices.filter((service) => service.isPrimary);
  const secondaryServices = allServices.filter((service) => !service.isPrimary);

  const { register, setValue } = useFormContext();

  return (
    <div className="flex flex-col space-y-4">
      {showHeader && <p className="font-emphasize text-lg">Services</p>}
      <div className={clsx('grid lg:grid-cols-2 lg:flex-row lg:space-x-12')}>
        <div className="flex flex-col space-y-2">
          <p>Primary services</p>
          <div>
            <MultiSelect
              {...register(`${name}.primaryServices`)}
              onChange={(value) => {
                setValue(
                  `${name}.primaryServices`,
                  value.map((v) => v.value)
                );
              }}
              options={primaryServices.map((service) => ({
                value: service.id,
                label: service.name
              }))}
              defaultValue={
                defaultServices
                  .filter((service) => service.isPrimary)
                  ?.map((service) => ({
                    value: service.id,
                    label: service.name
                  })) ?? null
              }
            />
          </div>
        </div>
        <div className="flex flex-col space-y-2">
          <p>Secondary services</p>
          <div>
            <MultiSelect
              {...register(`${name}.secondaryServices`)}
              onChange={(value) => {
                setValue(
                  `${name}.secondaryServices`,
                  value.map((v) => v.value)
                );
              }}
              options={secondaryServices.map((service) => ({
                value: service.id,
                label: service.name
              }))}
              defaultValue={
                defaultServices
                  .filter((service) => !service.isPrimary)
                  ?.map((service) => ({
                    value: service.id,
                    label: service.name
                  })) ?? null
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};
