import type { Metadata } from 'next';
import { headers } from 'next/headers';
import type { ReactNode } from 'react';
import { NONCE_HEADER } from '@rastro/security/headers';
import { themeInitScript } from '@rastro/ui';
import { ADMIN_TITLE } from '@/config/site';
import '@/lib/fonts';
import { QueryProvider } from '@/lib/query/QueryProvider';
import './globals.css';

export const metadata: Metadata = {
  title: ADMIN_TITLE,
  robots: { index: false, follow: false },
};

export interface RootLayoutProps {
  children: ReactNode;
}

export default async function RootLayout({ children }: RootLayoutProps) {
  const nonce = (await headers()).get(NONCE_HEADER) ?? undefined;

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
      </head>
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
