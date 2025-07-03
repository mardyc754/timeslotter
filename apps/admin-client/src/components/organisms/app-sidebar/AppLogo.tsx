'use client';

import { GalleryVerticalEnd, Store } from 'lucide-react';

import { useAuth } from '@/hooks/auth/useAuth';

import { Separator } from '@/components/ui/separator';
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from '@/components/ui/sidebar';

export const AppLogo = () => {
  const { currentUser } = useAuth();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton size="lg" asChild>
          <a href="/">
            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
              {/* TODO: Replace this icon with actual one or replace logo as png */}
              <GalleryVerticalEnd className="size-4" />
            </div>
            <div className="flex flex-col gap-0.5 leading-none">
              <span className="">Timeslotter Admin</span>
            </div>
          </a>
        </SidebarMenuButton>
      </SidebarMenuItem>
      {currentUser?.company?.name && (
        <>
          <Separator />
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  {/* TODO: Replace this icon with actual one or replace logo as png */}
                  <Store className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="">{currentUser.company.name}</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </>
      )}
    </SidebarMenu>
  );
};
