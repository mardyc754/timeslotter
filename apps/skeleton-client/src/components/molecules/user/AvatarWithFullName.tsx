import { Avatar } from '@/components/atoms/avatars/Avatar';

import { getUserFullName } from '@/utils/userUtils';

type AvatarWithFullNameProps = {
  data: {
    firstName: string | null;
    lastName: string | null;
  };
};
export const AvatarWithFullName = ({ data }: AvatarWithFullNameProps) => {
  return (
    <>
      <Avatar data={data} />
      <span className="cursor-pointer truncate font-semibold">
        {getUserFullName(data) ?? 'Unknown User'}
      </span>
    </>
  );
};
