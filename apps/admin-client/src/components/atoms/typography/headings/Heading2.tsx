import { CardTitle } from '@/components/ui/card';

type Heading2Props = {
  children: string;
  className?: string;
  textSize?: string;
  color?: string;
};

const Heading2 = ({
  children,
  color = 'ring',
  className = '',
  textSize = 'text-4xl'
}: Heading2Props) => {
  return <CardTitle>{children}</CardTitle>;
};

export default Heading2;
