import { config, library } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { fas } from '@fortawesome/free-solid-svg-icons';
import type { Metadata } from 'next';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { Toaster } from 'react-hot-toast';

import { outfitSemiBold, robotoBold } from '@/settings/fontSetting';

import { Footer, Navbar } from '@/components/organisms/layout';

import '@/styles/globals.css';

import ClientProviders from './client-providers';
import Providers from './providers';

config.autoAddCss = false;
library.add(fas);

export const metadata: Metadata = {
  title: 'Home | Reservation App',
  description: 'Professional cleaning services'
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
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
          <Toaster
            toastOptions={
              {
                // success: {
                //   style: {
                //     background: 'green',
                //     color: 'white'
                //   }
                // },
                // error: {
                //   style: {
                //     background: 'red',
                //     color: 'white'
                //   },
                //   iconTheme: {
                //     primary: 'white',
                //     secondary: 'red'
                //   }
                // }
              }
            }
          />
          {/* <ClientProviders isSsrMobile={isSsrMobile}> */}
          <ClientProviders isSsrMobile={false}>
            <Navbar />
            <main className="flex min-h-screen flex-col bg-background">
              {children}
            </main>
            <Footer />
          </ClientProviders>
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;
