import { HydrationBoundary } from '@tanstack/react-query';

import { fetchCompanyData } from '@/server/prefetchCompanyData';

import { redirectIfUnauthenticated } from '@/hooks/auth/redirectIfUnauthenticated';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';

export default async function Home() {
  const state = await fetchCompanyData(1); // TODO: Hardcoded ID for now, make it dynamic

  await redirectIfUnauthenticated();

  return (
    <HydrationBoundary state={state.dehydratedState}>
      <WrapperWithHeading title="Home" />
    </HydrationBoundary>
  );
}
