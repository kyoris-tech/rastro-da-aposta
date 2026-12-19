import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import type { ReactNode } from 'react';
import { themeInitScript } from '@rastro/ui';
import { SiteFooter } from '@/components/site/site-footer';
import { PillNav } from '@/components/site/pill-nav';
import '@/fonts';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://rastrodaaposta.com.br'),
  title: { default: 'Rastro da Aposta', template: '%s · Rastro da Aposta' },
  description:
    'Monte em minutos uma denúncia completa sobre publicidade de apostas, com perfil, link e código promocional, pronta para o Fala.BR e os canais certos. Gratuito e sem cadastro.',
  openGraph: { locale: 'pt_BR', siteName: 'Rastro da Aposta', type: 'website' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FBFAF7' },
    { media: '(prefers-color-scheme: dark)', color: '#0F1626' },
  ],
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  // O nonce vem do proxy.ts; ler os cabeçalhos também deixa a página dinâmica, para cada resposta ter o seu.
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script nonce={nonce} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a
          href="#conteudo"
          className="sr-only rounded-md bg-primary px-4 py-3 font-semibold text-on-primary focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
        >
          Pular para o conteúdo
        </a>
        <PillNav />
        <main id="conteudo" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
