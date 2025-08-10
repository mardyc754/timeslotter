import type { LucideIcon } from 'lucide-react';

import { cn } from '@/lib/shadcn';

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
