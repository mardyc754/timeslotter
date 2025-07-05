import { config, library } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { fas } from '@fortawesome/free-solid-svg-icons';
import type { Metadata } from 'next';
import 'react-big-calendar/lib/css/react-big-calendar.css';

import { outfitSemiBold, robotoBold } from '@/settings/fontSetting';

import '@/styles/globals.css';

import Providers from './providers';

config.autoAddCss = false;
library.add(fas);

export const metadata: Metadata = {
  title: 'Home | Reservation App',
  description: 'Professional cleaning services'
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  // const companyData = await getCurrentCompany({
  //   Cookie: (await headers()).get('cookie'),
  //   'x-ssr-origin': (await headers()).get('host') ?? ''
  // });

  return (
    <html
      lang="en"
      suppressHydrationWarning // recommended by next-themes documentation
    >
      <body
        className={`${outfitSemiBold.variable} ${robotoBold.variable}`}
        suppressHydrationWarning // to ignore grammarly extension adding tags
      >
        <Providers>
          {/* <Toaster /> */}
          {children}
          {/* <ClientProviders isSsrMobile={isSsrMobile}> */}
          {/* <ClientProviders isSsrMobile={false}>
            <Navbar companyData={companyData} />
            <main className="flex min-h-screen flex-col bg-background">
              {children}
            </main>
            <Footer companyData={companyData} />
          </ClientProviders> */}
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;
