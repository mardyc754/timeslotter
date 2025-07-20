import { config, library } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { fas } from '@fortawesome/free-solid-svg-icons';
import type { Metadata } from 'next';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { Toaster } from 'react-hot-toast';

import { getCurrentCompanySsr } from '@/server/api';

import { Footer } from '@/components/organisms/layout/Footer';
import { Navbar } from '@/components/organisms/layout/Navbar';

import '@/styles/globals.css';

import ClientProviders from '../../client-providers';

config.autoAddCss = false;
library.add(fas);

export const metadata: Metadata = {
  title: 'Home | Reservation App',
  description: 'Professional services'
};

const SubdomainLayout = async ({ children }: { children: React.ReactNode }) => {
  const companyData = await getCurrentCompanySsr();

  return (
    <>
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
        <main className="flex min-h-screen flex-col bg-background">
          {children}
        </main>
        <Footer companyData={companyData} />
      </ClientProviders>
    </>
  );
};

export default SubdomainLayout;
