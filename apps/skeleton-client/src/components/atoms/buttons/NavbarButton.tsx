import Link from 'next/link';

type NavbarButtonProps = {
  children: React.ReactNode;
  href?: string;
};

export const NavbarButton = ({ href = '', children }: NavbarButtonProps) => {
  return (
    <Link href={href}>
      <button className={'cursor-pointer py-2 text-base font-semibold'}>
        {children}
      </button>
    </Link>
  );
};
