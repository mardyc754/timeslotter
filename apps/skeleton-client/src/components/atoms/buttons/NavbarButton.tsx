import Link from 'next/link';

type NavbarButtonProps = {
  children: React.ReactNode;
  href?: string;
};

export const NavbarButton = ({ href = '', children }: NavbarButtonProps) => {
  return (
    <Link href={href}>
      <button className={'font-link cursor-pointer py-2 text-base'}>
        {children}
      </button>
    </Link>
  );
};
