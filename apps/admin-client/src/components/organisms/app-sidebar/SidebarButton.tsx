import { LucideIcon } from 'lucide-react';

import { SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';

type SidebarButtonProps = {
  title: string;
  url: string;
  icon: LucideIcon;
  disabled?: boolean;
};

export const SidebarButton = ({
  title,
  url,
  icon: Icon,
  disabled = false
}: SidebarButtonProps) => {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild disabled={disabled}>
        <a href={url}>
          <Icon />
          <span>{title}</span>
        </a>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
};
