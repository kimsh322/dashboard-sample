'use client';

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

import { MENU } from './menu';
import { NavMain } from './NavMain';
import { NavUser } from './NavUser';

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const user = {
    name: '유저이름',
    email: 'test@test.com',
    avatar: '/vercel.svg',
  };

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="border-b">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center pt-2 p-4">
              <div className="w-2/3">
                <div>로고</div>
                {/* <Image
                  src="/file.svg"
                  alt="Dister Logo"
                  width={120}
                  height={40}
                  priority
                  style={{ width: '100%', height: 'auto' }}
                /> */}
              </div>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain menus={MENU} />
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
