'use client';

import { Company } from '@timeslotter/validation-schemas/api/company';
import { GalleryVerticalEnd, Store } from 'lucide-react';
import Link from 'next/link';

import { useCompany } from '@/hooks/company/queries';

import { Separator } from '@/components/ui/separator';
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from '@/components/ui/sidebar';

type AppLogoProps = {
  companyData?: Company | null;
};

export const AppLogo = ({ companyData }: AppLogoProps) => {
  const { data: company } = useCompany(companyData?.subdomain);

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton size="lg" asChild>
          <Link href="/">
            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
              {/* TODO: Replace this icon with actual one or replace logo as png */}
              <GalleryVerticalEnd className="size-4" />
            </div>
            <div className="flex flex-col gap-0.5 leading-none">
              <span className="">Timeslotter Admin</span>
            </div>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
      {companyData && (
        <>
          <Separator />
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/admin">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  {/* TODO: Replace this icon with actual one or replace logo as png */}
                  <Store className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="">{company?.name ?? companyData.name}</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </>
      )}
    </SidebarMenu>
  );
};
