import {
  Button as ShadcnButton,
  type ButtonProps as ShadcnButtonProps
} from '@timeslotter/ui/components/ui/button';

import { OptionalLink } from '../links/OptionalLink';

export type ButtonProps = {
  href?: string;
  anchorProps?: React.AnchorHTMLAttributes<HTMLAnchorElement>;
} & ShadcnButtonProps;

export const Button = ({
  children,
  href,
  ref,
  anchorProps,
  disabled,
  ...props
}: ButtonProps) => {
  return (
    <OptionalLink href={!disabled ? href : undefined} passHref {...anchorProps}>
      <ShadcnButton ref={ref} disabled={disabled} {...props}>
        {children}
      </ShadcnButton>
    </OptionalLink>
  );
};
