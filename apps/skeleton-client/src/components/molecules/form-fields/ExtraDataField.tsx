'use client';

import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useEffect, useState } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';

import { cn } from '@/lib/shadcn';

import { type ServiceWithUnit } from '@timeslotter/validation-schemas/api/services';

import { Button } from '@/components/atoms/buttons/Button';
import { NumericInput } from '@/components/atoms/forms/NumericInput';

type ExtraDataFieldProps = {
  data: ServiceWithUnit;
  name: string;
  defaultValue?: number;
  onChangeNumberOfUnits: (value: number) => void;
  disabled?: boolean;
};

export const ExtraDataField = ({
  data,
  name,
  defaultValue,
  disabled = false,
  onChangeNumberOfUnits
}: ExtraDataFieldProps) => {
  const { name: serviceName, unit } = data;

  const [selected, setSelected] = useState(!!defaultValue);

  const { setValue } = useFormContext();
  const currentNumberOfUnits = useWatch({ name }) as number;
  // enable numeric field on button click
  // or disable it when number of units becomes 0
  useEffect(() => {
    if (selected) {
      setValue(name, defaultValue ? defaultValue : 1); // set the value to 1 if increase from 0 or undefined
      onChangeNumberOfUnits(defaultValue ? defaultValue : 1);
    } else {
      setValue(name, 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  // or disable it when number of units becomes 0
  useEffect(() => {
    if (currentNumberOfUnits === 0) {
      setSelected(false);
    }
  }, [currentNumberOfUnits]);

  return (
    <div
      className={`bg-card flex items-center justify-between rounded-lg border-2 px-5 py-4 shadow-md focus:outline-hidden`}
    >
      <div className={`flex flex-col`}>
        <p className={cn('font-medium', disabled && 'text-slate-400')}>
          {serviceName}
        </p>
        {unit && (
          <p
            className={cn('text-sm', disabled && 'text-slate-400')}
          >{`${unit.price} PLN/${unit.shortName}`}</p>
        )}
      </div>
      {selected ? (
        <NumericInput
          initialValue={defaultValue}
          name={name}
          min={0}
          max={50}
          variant="contained-controls"
          onChange={onChangeNumberOfUnits}
        />
      ) : (
        <div>
          <Button
            className="flex h-auto items-center rounded-full p-3"
            onClick={(e) => {
              e.preventDefault();
              setSelected(true);
            }}
            disabled={disabled}
          >
            <FontAwesomeIcon icon={faPlus} className="h-3 w-3" />
          </Button>
        </div>
      )}
    </div>
  );
};
