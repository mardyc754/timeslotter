import type { ThemePalette } from '@timeslotter/validation-schemas/api/company';

import { defaultPalette } from '@/constants/defaultPalette';
import { themePalette } from '@/constants/mappings';

import { cn } from '@/lib/shadcn';

import { RadioGroup } from './RadioGroup';

type ThemePaletteRadioGroupProps = {
  themePalettes: ThemePalette[];
  name: string;
  label: string;
};

export const ThemePaletteRadioGroup = ({
  themePalettes,
  name,
  label
}: ThemePaletteRadioGroupProps) => {
  return (
    <RadioGroup
      name={name}
      label={label}
      optionList={Array.from(themePalettes).map((palette) => ({
        name: palette.name,
        value: palette.id,
        endSlot: () => {
          const currentPalette =
            themePalette[palette.name as keyof typeof themePalette] ??
            defaultPalette;
          return (
            <div
              key={palette.id}
              className="flex flex-1 flex-col items-center justify-center gap-2"
            >
              <div className="flex gap-2">
                {[
                  currentPalette.primary,
                  currentPalette.secondary,
                  currentPalette.background
                ].map((color, index) => (
                  <div
                    key={index}
                    className={cn('border-border h-5 w-5 border-2', color)}
                  />
                ))}
              </div>
            </div>
          );
        }
      }))}
    />
  );
};
