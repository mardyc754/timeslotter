import { Metadata } from 'next';

import { getCurrentUserSsr } from '@/server/user';

import { Button } from '@/components/atoms/buttons/Button';
import { HeaderWithNavbar } from '@/components/organisms/headers/HeaderWithNavbar';

import { isAuthenticated } from '@/utils/userUtils';

export const metadata: Metadata = {
  title: 'Home | Timeslotter',
  description: 'Application for managing reservation system'
};

export default async function Home() {
  const userData = await getCurrentUserSsr();

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <HeaderWithNavbar />
      <main className="flex flex-col gap-20 px-4 pb-32 pt-24 md:px-16">
        <div>
          <h2 className="text-5xl font-semibold">
            Welcome to the Timeslotter!
          </h2>
          <p className="mt-4 text-lg">
            This is an application that will help you to create and manage your
            website for reservation system
          </p>
        </div>
        <div>
          <Button href={isAuthenticated(userData) ? '/admin' : '/sign-in'}>
            Start managing
          </Button>
        </div>
      </main>
    </div>
  );
}
