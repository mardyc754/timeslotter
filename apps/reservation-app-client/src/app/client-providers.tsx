'use client';

import { ThemeProvider } from 'next-themes';

// import { IsSsrMobileContext } from '@/providers/IsMobileContext';

// import { useAuth } from '@/hooks/auth/useAuth';

// import { PageLoader } from '@/components/molecules/status-indicators';

type ClientProvidersProps = {
  children: React.ReactNode;
  isSsrMobile: boolean;
};

// TODO: move some functionalities (such as the PageLoader and isSsrMobile) to server components
const ClientProviders = ({ children, isSsrMobile }: ClientProvidersProps) => {
  // for (const [key, value] of Object.entries(theme.light)) {
  //     document.documentElement.style.setProperty(`--${key}`, value);

  // }

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {/* <IsSsrMobileContext.Provider value={isSsrMobile}>
        <PageLoader isSuccess={isSuccess}>{() => children}</PageLoader>
      </IsSsrMobileContext.Provider> */}
      {children}
    </ThemeProvider>
  );
};

export default ClientProviders;
