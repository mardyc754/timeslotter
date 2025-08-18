import { getCurrentUserAndCompanySsr } from '@/server/company';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { TodoList } from '@/components/organisms/lists/TodoList';

export default async function AdminHome() {
  const data = await getCurrentUserAndCompanySsr();

  return (
    <WrapperWithHeading title="Home">
      <p>
        Welcome to the admin dashboard! Here you can manage your reservations,
        services and more.
      </p>
      <TodoList companyData={data.companyData} />
    </WrapperWithHeading>
  );
}
