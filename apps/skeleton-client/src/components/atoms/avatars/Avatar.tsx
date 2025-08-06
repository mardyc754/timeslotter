import type { AuthenticatedUser } from '@timeslotter/validation-schemas/api/auth';

import {
  AvatarFallback,
  AvatarImage,
  Avatar as ShadcnAvatar
} from '@/components/shadcn/ui/avatar';

import { getUserFullName, getUserInitials } from '@/utils/userUtils';

type AvatarProps = {
  user: Pick<AuthenticatedUser, 'firstName' | 'lastName'>;
};

export function Avatar({ user }: AvatarProps) {
  return (
    <ShadcnAvatar className="border-rounded-full h-8 w-8">
      <AvatarImage src="" alt={getUserFullName(user) ?? 'user avatar'} />
      <AvatarFallback className="bg-border">
        {getUserInitials(user)}
      </AvatarFallback>
    </ShadcnAvatar>
  );
}
