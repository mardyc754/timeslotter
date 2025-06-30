import { text } from 'stream/consumers';

import { cn } from '@/lib/shadcn';

import { CardTitle } from '@/components/ui/card';

type Heading1Props = {
  children: string;
  className?: string;
  textSize?: string;
  color?: string;
};

const Heading1 = ({
  children,
  color = 'ring',
  className = '',
  textSize = 'text-5xl'
}: Heading1Props) => {
  return <h1 className={cn('font-bold', textSize, className)}>{children}</h1>;
};

export default Heading1;
