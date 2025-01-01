import { Heading1 } from '@/components/atoms/typography/headings';

import { UserProfileCard } from '../organisms/cards';
import { Tabs } from '../organisms/tabs';
import type { TabsSlot } from '../organisms/tabs/Tabs';

type ProfilePageTemplateProps = {
  slots: TabsSlot[];
  defaultTab?: string;
};

export const ProfilePageTemplate = ({
  slots,
  defaultTab = '0'
}: ProfilePageTemplateProps) => {
  return (
    <div className="p-16">
      <Heading1>Your profile</Heading1>
      <div className="py-8">
        <Tabs
          defaultTab={defaultTab}
          tabsListClasses={'grid-cols-3'}
          slots={[
            ...slots,
            {
              name: 'Profile Data',
              content: () => <UserProfileCard />
            }
          ]}
        />
      </div>
    </div>
  );
};
