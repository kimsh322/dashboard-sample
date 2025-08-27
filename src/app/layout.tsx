import type { Metadata } from 'next';

import { SidebarInset } from '@/components/ui/sidebar';
import { RootProvider } from '@/providers';
import { AppSidebar } from '@/sidebar/AppSidebar';

import './globals.css';

export const metadata: Metadata = {
  title: 'Dister',
  description: 'Dister 3.0',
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
