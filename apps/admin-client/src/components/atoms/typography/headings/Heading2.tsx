import { CardTitle } from '@/components/ui/card';

type Heading2Props = {
  children: string;
  className?: string;
  textSize?: string;
  color?: string;
};

export const Heading2 = ({ children }: Heading2Props) => {
  return <CardTitle>{children}</CardTitle>;
};
