'use client';

import { ChevronRight, LucideIcon } from 'lucide-react';

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger
} from '@/components/ui/collapsible';
import {
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem
} from '@/components/ui/sidebar';

// Example item data:
// const item = {
//   title: 'Playground',
//   url: '#',
//   icon: SquareTerminal,
//   isActive: true,
//   items: [
//     {
//       title: 'History',
//       url: '#'
//     },
//     {
//       title: 'Starred',
//       url: '#'
//     },
//     {
//       title: 'Settings',
//       url: '#'
//     }
//   ]
// };

type SidebarDropdownItem = {
  title: string;
  url: string;
  Icon: LucideIcon;
};

type SidebarDropdownProps = {
  title: string;
  url: string;
  icon: LucideIcon;
  isActive?: boolean;
  items?: SidebarDropdownItem[];
};

export function SidebarDropdown({
  title,
  icon: Icon,
  isActive = false,
  items
}: SidebarDropdownProps) {
  return (
    <Collapsible asChild defaultOpen={isActive} className="group/collapsible">
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton tooltip={title}>
            <Icon />
            <span>{title}</span>
            <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {items?.map((subItem) => (
              <SidebarMenuSubItem key={subItem.title}>
                <SidebarMenuSubButton asChild>
                  <a href={subItem.url}>
                    <subItem.Icon />
                    <span>{subItem.title}</span>
                  </a>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}
