import { AdminUser } from '@timeslotter/validation-schemas/api/auth';
import { Company } from '@timeslotter/validation-schemas/api/company';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import 'react-big-calendar/lib/css/react-big-calendar.css';

import { getCurrentUserSsr } from '@/server/user';

import { ThemeToggleButton } from '@/components/atoms/buttons/ThemeToggleButton';
import { MainWrapper } from '@/components/atoms/wrappers/MainWrapper';
import { AppSidebar } from '@/components/organisms/app-sidebar/AppSidebar';
import { Breadcrumb } from '@/components/organisms/breadcrumbs/Breadcrumb';
import { Separator } from '@/components/ui/separator';
import { SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';

import { isAuthenticated } from '@/utils/userUtils';

import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Timeslotter Admin',
  description: 'Application for managing reservation system'
};

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const userData = await getCurrentUserSsr();

  if (!isAuthenticated(userData)) {
    return redirect('/sign-in');
  }

  let companyData: Company | null = null;
  if (Object.keys(userData).length > 0) {
    companyData = (userData as AdminUser).company;
  }

  return (
    <>
      <AppSidebar companyData={companyData} userData={userData as AdminUser} />
      <SidebarInset>
        <MainWrapper>
          <div className="flex items-center justify-between">
            <header className="flex items-center">
              <SidebarTrigger />
              <Separator orientation="vertical" className="mr-2 h-4" />
              <Breadcrumb />
            </header>
            <ThemeToggleButton />
          </div>
          {children}
        </MainWrapper>
      </SidebarInset>
    </>
  );
}
