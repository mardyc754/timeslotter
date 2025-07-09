import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { AdminScheduler } from '@/components/organisms/scheduler/AdminScheduler';

export default async function CalendarPage() {
  return (
    // <HydrationBoundary state={state.dehydratedState}>
    <WrapperWithHeading title="Calendar">
      <AdminScheduler />
    </WrapperWithHeading>
    // </HydrationBoundary>
  );
}
