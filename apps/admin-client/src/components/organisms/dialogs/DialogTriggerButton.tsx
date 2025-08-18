// import { Button } from '@timeslotter/ui/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger as DialogTriggerBase
} from '@timeslotter/ui/components/ui/dialog';
import clsx from 'clsx';

import { Button, type ButtonProps } from '@/components/atoms/buttons/Button';

export interface DialogTriggerButtonProps extends ButtonProps {
  buttonLabel: string;
  className?: string;
  dialogTitle?: string;
  dialogDescription?: string;
  children: React.ReactNode;
  actions?: ButtonProps[];
}

export const DialogTriggerButton = ({
  buttonLabel,
  dialogTitle,
  dialogDescription,
  className,
  children,
  ...props
}: // actions
DialogTriggerButtonProps) => {
  return (
    <Dialog>
      <DialogTriggerBase asChild>
        <Button {...props}>{buttonLabel}</Button>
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
