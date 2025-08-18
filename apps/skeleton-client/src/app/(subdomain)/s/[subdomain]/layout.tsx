import { config, library } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { fas } from '@fortawesome/free-solid-svg-icons';
import type { Metadata } from 'next';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { Toaster } from 'react-hot-toast';

import { getCurrentCompanySsr, getThemeSsr } from '@/server/api';

import {
  deliusSwashCaps,
  dmSans,
  gabriela,
  geist,
  geistMono,
  inter,
  jetBrainsMono,
  libreBaskerville,
  lora,
  merriweather,
  montserrat,
  outfitSemiBold,
  poppins,
  robotoBold,
  robotoMono,
  sourceCodePro
} from '@/settings/fontSetting';

import { Footer } from '@/components/organisms/layout/Footer';
import { Navbar } from '@/components/organisms/layout/Navbar';

import '@/styles/globals.css';

import ClientProviders from '../../../client-providers';
import Providers from './providers';

config.autoAddCss = false;
library.add(fas);

export const metadata: Metadata = {
  title: 'Home | Reservation App',
  description: 'Professional services'
};

const SubdomainLayout = async ({ children }: { children: React.ReactNode }) => {
  const theme = await getThemeSsr();

  const companyData = await getCurrentCompanySsr();

  return (
    <html
      lang="en"
      suppressHydrationWarning // recommended by next-themes documentation
    >
      <head>
        <style>
          {`
            :root {
              ${Object.entries(theme.light)
                .map(([key, value]) => `--${key}: ${value}`)
                .join(';\n')}
            }

            .dark {
              ${Object.entries(theme.dark)
                .map(([key, value]) => `--${key}: ${value}`)
                .join(';\n')}
            }
          `}
        </style>
      </head>
      <body
        className={`${outfitSemiBold.variable} ${robotoBold.variable} ${deliusSwashCaps.variable} ${inter.variable} ${merriweather.variable} ${jetBrainsMono.variable} ${gabriela.variable} ${geist.variable} ${geistMono.variable} ${montserrat.variable} ${sourceCodePro.variable} ${robotoMono.variable} ${libreBaskerville.variable} ${lora.variable} ${poppins.variable} ${dmSans.variable}`}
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
            <Navbar companyData={companyData} />
            <main className="bg-background flex min-h-screen flex-col">
              {children}
            </main>
            <Footer companyData={companyData} />
          </ClientProviders>
        </Providers>
      </body>
    </html>
  );
};

export default SubdomainLayout;
