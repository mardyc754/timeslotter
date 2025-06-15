import Link from 'next/link';

type RegularLinkProps = {
  href: string;
  children: string;
};

const RegularLink = ({ href, children }: RegularLinkProps) => {
  return (
    <Link href={href}>
      <span className="text-primary-foreground400 font-link underline">
        {children}
      </span>
    </Link>
  );
};

export default RegularLink;
