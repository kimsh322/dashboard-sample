'use client';

import Image from 'next/image';
import * as React from 'react';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarRail,
} from '@/components/ui/sidebar';
import { NavMain } from '@/sidebar/NavMain';
import { NavUser } from '@/sidebar/NavUser';

import { MENU } from './menu';

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const user = {
    name: '에이베러 개발자',
    email: 'test@a-better.co.kr',
    avatar: '/vercel.svg',
  };

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="border-b">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center pt-2 p-4">
              <div className="w-2/3">
                <Image
                  src="/logo_dister.png"
                  alt="Dister Logo"
                  width={120}
                  height={40}
                  priority
                  style={{ width: '100%', height: 'auto' }}
                />
              </div>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={MENU} />
        {/* 드롭다운 없는 메뉴 */}
        {/* <NavProjects projects={MENU.projects} /> */}
      </SidebarContent>
      <SidebarFooter className="border-t">
        <NavUser user={user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
