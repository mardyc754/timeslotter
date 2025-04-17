import {
  Button as ShadcnButton,
  ButtonProps as ShadcnButtonProps
} from '@/components/ui/button';

import { OptionalLink } from '../links';

export type ButtonProps = {
  href?: string;
} & ShadcnButtonProps;

const Button = ({ children, href, ref, ...props }: ButtonProps) => {
  return (
    <OptionalLink href={href} passHref>
      <ShadcnButton ref={ref} {...props}>
        {children}
      </ShadcnButton>
    </OptionalLink>
  );
};

export default Button;
