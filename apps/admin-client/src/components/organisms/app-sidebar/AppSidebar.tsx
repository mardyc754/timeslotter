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

import { useAuth } from '@/hooks/auth/useAuth';

import { Button } from '@/components/atoms/buttons';
import { UserDropdown } from '@/components/organisms/app-sidebar/UserDropdown';
import { Separator } from '@/components/ui/separator';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarSeparator
} from '@/components/ui/sidebar';

import { AppLogo } from './AppLogo';
import { SidebarButton } from './SidebarButton';
import { SidebarDropdown } from './SidebarDropdown';

// here will be the sidebar item configuration
const data = {
  navMain: [
    // {
    //   title: 'Home',
    //   url: '/',
    //   icon: Home
    // },
    {
      title: 'Home page settings',
      url: '/general',
      icon: Store
    },
    {
      title: 'Booking rules',
      url: '/booking-rules',
      icon: CalendarCog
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
  ],
  serviceOptions: [
    {
      title: 'Calendar',
      url: '/calendar',
      icon: Calendar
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
    }
  ]
};

export function AppSidebar() {
  const { currentUser } = useAuth();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <AppLogo companyData={currentUser?.company} />
      </SidebarHeader>
      <Separator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Page settings</SidebarGroupLabel>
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
        <SidebarGroup>
          <SidebarGroupLabel>Reservation aspects settings</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {data.serviceOptions.map((item) => (
                <SidebarButton
                  key={item.title}
                  title={item.title}
                  url={item.url}
                  icon={item.icon}
                />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Preview</SidebarGroupLabel>
            <SidebarGroupContent>
              <Button
                variant="outline"
                className="w-full"
                disabled={!currentUser?.company?.bookingRules}
                anchorProps={{
                  target: '_blank',
                  rel: 'noopener noreferrer'
                }}
                // TODO: here instead of localhost, use the booking page URL from the config
                href="http://localhost:3000"
              >
                Show booking page preview
              </Button>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <UserDropdown />
      </SidebarFooter>
    </Sidebar>
  );
}
