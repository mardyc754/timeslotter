import { cn } from '@/lib/shadcn';

type Heading1Props = {
  children: string;
  className?: string;
  textSize?: string;
  color?: string;
};

export const Heading1 = ({
  children,
  className = '',
  textSize = 'text-5xl'
}: Heading1Props) => {
  return <h1 className={cn('font-bold', textSize, className)}>{children}</h1>;
};
