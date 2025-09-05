import {
  Card,
  CardContent,
  CardFooter,
  CardHeader
} from '@timeslotter/ui/components/ui/card';

import { cn } from '@/lib/shadcn';

import { Heading2 } from '@/components/atoms/typography/headings/Heading2';

export type CardWrapperProps = {
  cardTitle?: string;
  cardWrapperClassName?: string;
  cardContentClassName?: string;
  footerClassName?: string;
  footerContent?: React.ReactNode;
  contentWrapper?: ({
    children
  }: {
    children: React.ReactNode;
  }) => React.JSX.Element;
  children?: React.ReactNode;
};

export const CardWrapper = ({
  cardTitle,
  cardWrapperClassName,
  cardContentClassName,
  footerClassName,
  contentWrapper: ContentWrapper,
  footerContent,
  children
}: CardWrapperProps) => {
  const Wrapper =
    ContentWrapper ??
    (({ children }: { children: React.ReactNode }) => <>{children}</>);
  return (
    <Card className={cn('space-y-8 px-4', cardWrapperClassName)}>
      {cardTitle && (
        <CardHeader className="pt-4">
          <Heading2>{cardTitle}</Heading2>
        </CardHeader>
      )}
      <Wrapper>
        <CardContent className={cn('grid', cardContentClassName)}>
          {children}
        </CardContent>
      </Wrapper>
      <CardFooter
        className={cn(
          'flex-end flex-row-reverse justify-between p-4',
          footerClassName
        )}
      >
        {footerContent}
      </CardFooter>
    </Card>
  );
};
