import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { AdminScheduler } from '@/components/organisms/scheduler/AdminScheduler';

export default async function CalendarPage() {
  return (
    // <HydrationBoundary state={state.dehydratedState}>
    <WrapperWithHeading title="Calendar">
      {/* TODO: Replace with admin scheduler when authorization will be done on backend */}
      {/* <Scheduler events={visitEvents} userRole="client" /> */}
      <AdminScheduler />
    </WrapperWithHeading>
    // </HydrationBoundary>
  );
}
