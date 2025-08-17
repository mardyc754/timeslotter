import type { AuthenticatedUser } from '@timeslotter/validation-schemas/api/auth';

import { getUserFullName, getUserInitials } from '@/utils/userUtils';

import {
  AvatarFallback,
  AvatarImage,
  Avatar as ShadcnAvatar
} from '@timeslotter/ui/components/ui/avatar';

type AvatarProps = {
  data: Pick<AuthenticatedUser, 'firstName' | 'lastName'>;
};

export function Avatar({ data }: AvatarProps) {
  return (
    <ShadcnAvatar className="border-rounded-full h-8 w-8">
      <AvatarImage src="" alt={getUserFullName(data) ?? 'user avatar'} />
      <AvatarFallback className="bg-border">
        {getUserInitials(data)}
      </AvatarFallback>
    </ShadcnAvatar>
  );
}
