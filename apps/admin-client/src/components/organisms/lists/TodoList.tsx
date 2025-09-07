import type { Company } from '@timeslotter/validation-schemas/api/company';

import { TodoListLink } from '@/components/molecules/links/TodoListLink';

type TodoListProps = {
  companyData: Company | null;
};

export const TodoList = ({ companyData }: TodoListProps) => {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold">First steps</h2>
      <TodoListLink
        href="admin/general"
        title="Configure general settings"
        description="Configure your company settings, such as name, address, and contact information. Also,
         configure the appearance settings, such as colors, logo and home page content."
        status={companyData ? 'done' : 'todo'}
      />
      <TodoListLink
        href="admin/booking-rules"
        title="Configure booking rules"
        description="Set up your booking rules, such as minimum and maximum working hours, cancellation policies,
        and more."
        status={companyData?.bookingRules?.changed ? 'done' : 'todo'}
      />
    </div>
  );
};
