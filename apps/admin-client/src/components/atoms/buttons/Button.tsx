import {
  Button as ShadcnButton,
  ButtonProps as ShadcnButtonProps
} from '@/components/ui/button';

import { OptionalLink } from '../links';

export type ButtonProps = {
  href?: string;
  anchorProps?: React.AnchorHTMLAttributes<HTMLAnchorElement>;
} & ShadcnButtonProps;

const Button = ({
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

export default Button;
