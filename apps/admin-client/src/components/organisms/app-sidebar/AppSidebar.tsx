'use client';

import {
  Banknote,
  Calendar,
  CalendarCog,
  HandHelping,
  Home,
  Mail,
  MessageCircle,
  MessageSquareDot,
  Store,
  Users
} from 'lucide-react';

import { UserDropdown } from '@/components/organisms/app-sidebar/UserDropdown';
import { Separator } from '@/components/ui/separator';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu
} from '@/components/ui/sidebar';

import { AppLogo } from './AppLogo';
import { SidebarButton } from './SidebarButton';
import { SidebarDropdown } from './SidebarDropdown';

// here will be the sidebar item configuration
const data = {
  navMain: [
    {
      title: 'Home',
      url: '/',
      icon: Home
    },
    {
      title: 'Calendar',
      url: '/calendar',
      icon: Calendar
    },
    {
      title: 'General settings',
      url: '/general',
      icon: Store
    },
    {
      title: 'Booking rules',
      url: '/booking-rules',
      icon: CalendarCog
    },
    {
      title: 'Services',
      url: '/services',
      icon: HandHelping
      // isActive: true,
      // items: [
      //   {
      //     title: 'All services',
      //     url: '/services'
      //   },
      //   {
      //     title: 'Add service',
      //     url: '/services/create'
      //   }
      // ]
    },
    {
      title: 'Employees',
      url: '/employees',
      icon: Users
      // isActive: true,
      // items: [
      //   {
      //     title: 'All services',
      //     url: '/services'
      //   },
      //   {
      //     title: 'Add service',
      //     url: '/services/create'
      //   }
      // ]
    },
    {
      title: 'Notification settings',
      url: '/notifications',
      icon: MessageSquareDot,
      // isActive: true,
      items: [
        {
          title: 'Email notifications',
          url: '/notifications/email',
          Icon: Mail
        },
        {
          title: 'SMS notifications',
          url: '/notifications/sms',
          Icon: MessageCircle
        }
      ]
    },
    {
      title: 'Payments',
      url: '/payments',
      icon: Banknote
    }
  ]
};

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <AppLogo />
      </SidebarHeader>
      <Separator />
      <SidebarContent>
        <SidebarGroup>
          {/* <SidebarGroupLabel>Application</SidebarGroupLabel> */}
          <SidebarGroupContent>
            <SidebarMenu>
              {data.navMain.map((item) =>
                item.items ? (
                  <SidebarDropdown
                    url={item.url}
                    key={item.title}
                    title={item.title}
                    icon={item.icon}
                    items={item.items}
                  />
                ) : (
                  <SidebarButton
                    key={item.title}
                    title={item.title}
                    url={item.url}
                    icon={item.icon}
                  />
                )
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      {/* <Separator /> */}
      <SidebarFooter>
        {/* TODO: Get user from AuthProvider */}
        <UserDropdown />
      </SidebarFooter>
    </Sidebar>
  );
}
