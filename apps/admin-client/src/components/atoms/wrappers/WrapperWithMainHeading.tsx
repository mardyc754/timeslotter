import type { PropsWithChildren } from 'react';

import { Heading1 } from '@/components/atoms/typography/headings/Heading1';

interface WrapperWithHeadingProps {
  title: string;
}

export const WrapperWithHeading = ({
  title,
  children
}: PropsWithChildren<WrapperWithHeadingProps>) => {
  return (
    <div className="flex flex-col space-y-8">
      <Heading1>{title}</Heading1>
      <div className="flex max-w-full flex-col space-y-6">{children}</div>
    </div>
  );
};
