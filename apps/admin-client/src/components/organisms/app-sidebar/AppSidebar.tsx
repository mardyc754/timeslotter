import { Separator } from '@timeslotter/ui/components/ui/separator';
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
} from '@timeslotter/ui/components/ui/sidebar';
import { type AdminUser } from '@timeslotter/validation-schemas/api/auth';
import { type Company } from '@timeslotter/validation-schemas/api/company';
import {
  Banknote,
  Calendar,
  CalendarCog,
  Globe,
  HandHelping,
  ListCheck,
  Mail,
  MessageCircle,
  MessageSquareDot,
  Percent,
  Store,
  Users
} from 'lucide-react';

import { getCurrentUserSsr } from '@/server/user';

import { UserDropdown } from '@/components/organisms/app-sidebar/UserDropdown';

import { isAuthenticated } from '@/utils/userUtils';

import { AppLogo } from './AppLogo';
import { SidebarButton } from './SidebarButton';
import { SidebarDropdown } from './SidebarDropdown';

// here will be the sidebar item configuration
const data = {
  baseUrl: '/admin',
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
    // {
    //   title: 'Notification settings',
    //   url: '/notifications',
    //   icon: MessageSquareDot,
    //   // isActive: true,
    //   items: [
    {
      title: 'Email notifications',
      url: '/notifications/email',
      icon: Mail
    },
    {
      title: 'SMS notifications',
      url: '/notifications/sms',
      icon: MessageCircle
    },
    //   ]
    // },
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
      title: 'Service extra requirements',
      url: '/service-extra-requirements',
      icon: ListCheck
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
      title: 'Discounts',
      url: '/discounts',
      icon: Percent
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

export async function AppSidebar() {
  const userData = await getCurrentUserSsr();

  let companyData: Company | null = null;
  if (Object.keys(userData).length > 0) {
    companyData = (userData as AdminUser).company;
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <AppLogo companyData={companyData} />
      </SidebarHeader>
      <Separator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Page settings</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {data.navMain.map(
                (item) => (
                  // item.items ? (
                  //   <SidebarDropdown
                  //     baseUrl={data.baseUrl}
                  //     url={item.url}
                  //     key={item.title}
                  //     title={item.title}
                  //     icon={item.icon}
                  //     items={item.items}
                  //   />
                  // ) : (
                  <SidebarButton
                    key={item.title}
                    title={item.title}
                    url={`${data.baseUrl}${item.url}`}
                    icon={item.icon}
                  />
                )
                // )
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
                  url={`${data.baseUrl}${item.url}`}
                  icon={item.icon}
                />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel>Preview</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarButton
                disabled={!companyData?.subdomain}
                title="Show booking page preview"
                url={`${process.env.NEXT_PUBLIC_SKELETON_FRONTEND_BASE_URL}/s/${companyData?.subdomain}`}
                icon={Globe}
              />
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        {isAuthenticated(userData) && <UserDropdown userData={userData} />}
      </SidebarFooter>
    </Sidebar>
  );
}
