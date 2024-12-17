import { LucideIcon } from 'lucide-react';

import { SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';

type SidebarButtonProps = {
  title: string;
  url: string;
  icon: LucideIcon;
};

export const SidebarButton = ({
  title,
  url,
  icon: Icon
}: SidebarButtonProps) => {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild>
        <a href={url}>
          <Icon />
          <span>{title}</span>
        </a>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
};
