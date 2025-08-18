import { Separator } from '@timeslotter/ui/components/ui/separator';
import { SidebarProvider } from '@timeslotter/ui/components/ui/sidebar';
import {
  SidebarInset,
  SidebarTrigger
} from '@timeslotter/ui/components/ui/sidebar';
import type { Metadata } from 'next';
import 'react-big-calendar/lib/css/react-big-calendar.css';

import { ThemeToggleButton } from '@/components/atoms/buttons/ThemeToggleButton';
import { MainWrapper } from '@/components/atoms/wrappers/MainWrapper';
import { AppSidebar } from '@/components/organisms/app-sidebar/AppSidebar';
import { Breadcrumb } from '@/components/organisms/breadcrumbs/Breadcrumb';

import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Timeslotter Admin',
  description: 'Application for managing reservation system'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <MainWrapper>
          <div className="flex items-center justify-between">
            <header className="flex items-center">
              <SidebarTrigger />
              <Separator orientation="vertical" className="m-2 h-4" />
              <Breadcrumb />
            </header>
            <ThemeToggleButton />
          </div>
          {children}
        </MainWrapper>
      </SidebarInset>
    </SidebarProvider>
  );
}
