import clsx from 'clsx';

import { Heading2 } from '@/components/atoms/typography/headings/Heading2';
import { Heading3 } from '@/components/atoms/typography/headings/Heading3';

export interface ListWrapperProps {
  title: string;
  children?: React.ReactNode;
  component?: 'h2' | 'h3';
  contentWrapperClasses?: string;
}

export const ListWrapper = ({
  title,
  component = 'h3',
  contentWrapperClasses = '',
  children
}: ListWrapperProps) => {
  const Heading = component === 'h2' ? Heading2 : Heading3;
  return (
    <div className="py-8">
      <Heading>{title}</Heading>
      <div className={clsx('pt-4', contentWrapperClasses)}>{children}</div>
    </div>
  );
};
