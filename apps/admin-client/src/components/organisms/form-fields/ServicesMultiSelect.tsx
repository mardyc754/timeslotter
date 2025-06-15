import clsx from 'clsx';
import { useFormContext } from 'react-hook-form';

import type { Service } from '@/schemas/api/services';

import { MultiSelect } from '@/components/molecules/dropdowns/MultiSelect';

interface ChangeEmployeeDataFormProps {
  serviceData: Array<Service>;
  checkboxGroupsDirection?: 'row' | 'column';
  showHeader?: boolean;
  name?: string;
}

const ServicesMultiSelect = ({
  serviceData,
  showHeader = false,
  name = 'employeeServices'
}: ChangeEmployeeDataFormProps) => {
  const primaryServices = serviceData.filter((service) => service.isPrimary);
  const secondaryServices = serviceData.filter((service) => !service.isPrimary);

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
                primaryServices.length > 0
                  ? {
                      value: primaryServices[0].id,
                      label: primaryServices[0].name
                    }
                  : null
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
                secondaryServices.length > 0
                  ? {
                      value: secondaryServices[0].id,
                      label: secondaryServices[0].name
                    }
                  : null
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesMultiSelect;
