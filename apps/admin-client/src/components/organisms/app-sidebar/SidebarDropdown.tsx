import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger
} from '@timeslotter/ui/components/ui/collapsible';
import {
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem
} from '@timeslotter/ui/components/ui/sidebar';
import { ChevronRight, type LucideIcon } from 'lucide-react';
import Link from 'next/link';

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
  baseUrl?: string; // Optional base URL for the dropdown items
  title: string;
  url: string;
  icon: LucideIcon;
  isActive?: boolean;
  items?: SidebarDropdownItem[];
};

export function SidebarDropdown({
  baseUrl = '',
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
                  <Link href={`${baseUrl}${subItem.url}`}>
                    <subItem.Icon />
                    <span>{subItem.title}</span>
                  </Link>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}
