import { cn } from '@/lib/shadcn';

import { Heading2 } from '@/components/atoms/typography/headings';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader
} from '@/components/ui/card';

export type CardWrapperProps = {
  cardTitle: string;
  cardWrapperClassName?: string;
  cardContentClassName?: string;
  footerClassName?: string;
  footerContent?: React.ReactNode;
  children?: React.ReactNode;
};

export const CardWrapper = ({
  cardTitle,
  cardWrapperClassName,
  cardContentClassName,
  footerClassName,
  footerContent,
  children
}: CardWrapperProps) => {
  return (
    <Card className={cn('space-y-1 px-4', cardWrapperClassName)}>
      <CardHeader>
        <Heading2>{cardTitle}</Heading2>
      </CardHeader>
      <CardContent className={cn('grid max-w-5xl', cardContentClassName)}>
        {children}
      </CardContent>
      <CardFooter className={cn('flex justify-end p-4', footerClassName)}>
        {footerContent}
      </CardFooter>
    </Card>
  );
};
