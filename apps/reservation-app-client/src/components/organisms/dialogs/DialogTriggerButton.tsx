import type { DialogProps } from '@radix-ui/react-dialog';
import clsx from 'clsx';
import React from 'react';

import { Button, type ButtonProps } from '@/components/atoms/buttons/Button';

// import { Button } from '@timeslotter/ui/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger as DialogTriggerBase
} from '@timeslotter/ui/components/ui/dialog';

export interface DialogTriggerButtonProps extends ButtonProps {
  buttonLabel: React.ReactNode;
  className?: string;
  dialogTitle?: string;
  dialogDescription?: string;
  children: React.ReactNode;
  buttonClassName?: string;
  actions?: ButtonProps[];
  dialogProps?: DialogProps;
  ref?: React.Ref<HTMLButtonElement>;
  component?: React.ElementType;
}

export const DialogTriggerButton = ({
  buttonLabel,
  dialogTitle,
  dialogDescription,
  className,
  children,
  buttonClassName,
  dialogProps,
  component: Component = Button,
  ...props
}: DialogTriggerButtonProps) => {
  return (
    <Dialog {...dialogProps}>
      <DialogTriggerBase asChild>
        <Component {...props} className={buttonClassName}>
          {buttonLabel}
        </Component>
      </DialogTriggerBase>
      <DialogContent className={clsx(className)}>
        <DialogHeader>
          {dialogTitle && <DialogTitle>{dialogTitle}</DialogTitle>}
          {dialogDescription && (
            <DialogDescription>{dialogDescription}</DialogDescription>
          )}
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
};
