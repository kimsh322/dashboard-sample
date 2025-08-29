import type { Metadata } from 'next';

import { AppSidebar } from '@/components/sidebar/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { RootProvider } from '@/providers';

import './globals.css';

export const metadata: Metadata = {
  title: 'dashboard',
  description: 'dashboard',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body suppressHydrationWarning>
        <RootProvider>
          <AppSidebar />
          <SidebarInset>{children}</SidebarInset>
        </RootProvider>
      </body>
    </html>
  );
}
