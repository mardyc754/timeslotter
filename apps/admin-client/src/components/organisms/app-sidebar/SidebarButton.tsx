import {
  SidebarMenuButton,
  SidebarMenuItem
} from '@timeslotter/ui/components/ui/sidebar';
import type { LucideIcon } from 'lucide-react';

import { cn } from '@/lib/shadcn';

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
      <SidebarMenuButton
        asChild
        className={cn(disabled ? 'pointer-events-none opacity-50' : '')}
      >
        <a href={url}>
          <Icon />
          <span>{title}</span>
        </a>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
};
