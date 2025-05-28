'use client';

import { VisitDataContext } from '@/providers/VisitDataProvider';
import { use, useRef, useState } from 'react';

import { Button } from '@/components/atoms/buttons';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/shadcn/ui/dropdown-menu';

import { getPaymentStatus, getStatusFromVisitParts } from '@/utils/visitUtils';

import { PaymentStatus, ReservationStatus } from '@/types/enums';

import {
  CancelVisitButton,
  ChangeVisitDateButton,
  PayForVisitDialog
} from '../dialogs';

export const VisitActionsDropdown = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [hasOpenDialog, setHasOpenDialog] = useState(false);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);
  const focusRef = useRef<HTMLButtonElement>(null);

  function handleDialogItemSelect(e: React.SyntheticEvent) {
    e.preventDefault();
    focusRef.current = dropdownTriggerRef.current;
  }

  function handleDialogItemOpenChange(open: boolean) {
    setHasOpenDialog(open);
    if (open === false) {
      setDropdownOpen(false);
    }
  }

  const { visitData } = use(VisitDataContext);

  const visitStatus = getStatusFromVisitParts(visitData?.visitParts ?? []);
  const paymentStatus = visitData
    ? getPaymentStatus(visitData)
    : PaymentStatus.UNKNOWN;

  const canChangeVisitData =
    !!visitData &&
    ![
      ReservationStatus.CANCELLED,
      ReservationStatus.CLOSED,
      ReservationStatus.UNKNOWN
    ].includes(visitStatus);

  return (
    <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
      <DropdownMenuTrigger asChild>
        <Button ref={dropdownTriggerRef} variant="outline">
          Actions
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="flex flex-col gap-2"
        hidden={hasOpenDialog}
        onCloseAutoFocus={(event) => {
          if (focusRef.current) {
            focusRef.current.focus();
            focusRef.current = null;
            event.preventDefault();
          }
        }}
      >
        <ChangeVisitDateButton
          disabled={!visitData?.canDateBeChanged}
          variant="ghost"
          component={DropdownMenuItem}
          onSelect={handleDialogItemSelect}
          dialogProps={{ onOpenChange: handleDialogItemOpenChange }}
        />
        <CancelVisitButton
          disabled={canChangeVisitData}
          variant="ghost"
          component={DropdownMenuItem}
          onSelect={handleDialogItemSelect}
          dialogProps={{ onOpenChange: handleDialogItemOpenChange }}
        />
        {paymentStatus !== PaymentStatus.PAID && canChangeVisitData && (
          <PayForVisitDialog
            variant="ghost"
            component={DropdownMenuItem}
            onSelect={handleDialogItemSelect}
            dialogProps={{ onOpenChange: handleDialogItemOpenChange }}
          />
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
