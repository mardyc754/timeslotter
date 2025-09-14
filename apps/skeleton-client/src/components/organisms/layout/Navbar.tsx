import { cn } from '@/lib/shadcn';

import type { Company } from '@timeslotter/validation-schemas/api/company';

import { ThemeToggleButton } from '@/components/atoms/buttons/ThemeToggleButton';
import { Logo } from '@/components/atoms/logo/Logo';
import { NavbarButtons } from '@/components/molecules/NavbarButtons';

type NavbarProps = {
  companyData: Company;
};

export const Navbar = ({ companyData }: NavbarProps) => {
  // const { isMobile } = useMobileCheck();

  return (
    <header className="border-b-secondary flex items-center justify-end border-b-2 px-16 py-4 shadow-md">
      <div
        // className={cn(
        //   'flex',
        //   !isMobile ? 'w-1/2' : 'w-full items-center justify-center'
        // )}
        className={cn('flex', 'w-1/2')}
      >
        <Logo data={companyData} />
      </div>

      {/* <nav className={cn(!isMobile && 'flex w-3/4 items-end lg:w-1/2')}> */}
      <nav className={cn('flex w-3/4 items-end lg:w-1/2')}>
        <NavbarButtons />
        <ThemeToggleButton />
      </nav>
    </header>
  );
};
