import React from 'react';

import { Button, type ButtonProps } from '@/components/atoms/buttons/Button';

export const SubmitButton = ({ name, ...props }: ButtonProps) => {
  return (
    <Button
      {...props}
      type="submit"
      // className={`rounded-full bg-primary px-10 py-2 font-emphasize text-base text-primary-foreground shadow-md`}
    >
      {name}
    </Button>
  );
};
