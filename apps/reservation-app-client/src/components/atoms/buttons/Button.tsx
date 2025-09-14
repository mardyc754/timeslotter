import { cn } from '@/lib/shadcn';

import {
  Button as ShadcnButton,
  type ButtonProps as ShadcnButtonProps
} from '@timeslotter/ui/components/ui/button';

import { OptionalLink } from '../links/OptionalLink';

export type ButtonProps = ShadcnButtonProps & {
  // href?: string | UrlObject;
  href?: string;
  ref?: React.Ref<HTMLButtonElement>;
};

export const Button = ({
  children,
  onClick,
  className,
  href,
  ref,
  ...props
}: ButtonProps) => {
  return (
    <OptionalLink href={href} passHref>
      <ShadcnButton
        ref={ref}
        className={cn(
          'cursor-pointer',
          // 'rounded-full',

          // 'px-10 py-2 font-semibold text-base text-primary-foreground shadow-md',
          className
        )}
        onClick={onClick}
        {...props}
      >
        {children}
      </ShadcnButton>
    </OptionalLink>
  );
};
