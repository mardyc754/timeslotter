import type { NavigationButtonProps } from '@/components/atoms/buttons/NavigationButton';
import { Heading1 } from '@/components/atoms/typography/headings/Heading1';

import { IconIndicator } from '../molecules/status-indicators/IconIndicator';

type ResultPageTemplateProps = {
  heading: string;
  variant: 'success' | 'error';
  caption?: string;
  buttonData: NavigationButtonProps[];
  children?: React.ReactNode;
};

export const ResultPageWrapper = ({
  heading,
  variant,
  caption,
  children
}: ResultPageTemplateProps) => {
  return (
    <div className="p-16">
      <IconIndicator variant={variant} size="large" />
      <div className="flex flex-col items-center space-y-4 py-8">
        <Heading1>{heading}</Heading1>
        {caption && <p className="text-center">{caption}</p>}
        <div className="flex flex-col p-8 text-xl">{children}</div>
      </div>
    </div>
  );
};
