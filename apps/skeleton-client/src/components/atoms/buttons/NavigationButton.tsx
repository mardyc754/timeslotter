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
    <Link href={href} passHref>
      <button
        className={`bg-primary font-emphasize text-primary-foreground rounded-full px-10 py-2 text-base shadow-md ${className}`}
      >
        {name}
      </button>
    </Link>
  );
};
