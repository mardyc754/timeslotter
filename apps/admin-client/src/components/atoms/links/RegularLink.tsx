import Link from 'next/link';

type RegularLinkProps = {
  href: string;
  children: string;
};

export const RegularLink = ({ href, children }: RegularLinkProps) => {
  return (
    <Link href={href}>
      <span className="font-link text-primary underline">{children}</span>
    </Link>
  );
};
