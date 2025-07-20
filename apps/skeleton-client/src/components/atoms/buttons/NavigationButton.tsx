import Link from 'next/link';

export type NavigationButtonProps = {
  name: string;
  href: string;
  className?: string;
};

export const NavigationButton = ({
  name,
  href,
  className = ''
}: NavigationButtonProps) => {
  return (
    <Link href={href}>
      <button
        className={`rounded-full bg-primary px-10 py-2 font-emphasize text-base text-white shadow-md ${className}`}
      >
        {name}
      </button>
    </Link>
  );
};
