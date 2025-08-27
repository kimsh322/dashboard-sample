'use client';

import { SidebarProvider } from '@/components/ui/sidebar';

import { QueryProvider } from './QueryProvider';
import { ThemeProvider } from './ThemeProvider';

interface RootProviderProps {
  children: React.ReactNode;
}

export function RootProvider({ children }: RootProviderProps) {
  return (
    <QueryProvider>
      <ThemeProvider defaultTheme="system" enableSystem>
        <SidebarProvider>{children}</SidebarProvider>
      </ThemeProvider>
    </QueryProvider>
  );
}
