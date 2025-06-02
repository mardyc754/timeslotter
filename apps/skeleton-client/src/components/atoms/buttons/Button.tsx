import clsx from 'clsx';

import {
  Button as ShadcnButton,
  type ButtonProps as ShadcnButtonProps
} from '@/components/shadcn/ui/button';

import { OptionalLink } from '../links';

export type ButtonProps = ShadcnButtonProps & {
  href?: string;
  ref?: React.Ref<HTMLButtonElement>;
};

const Button = ({
  color = 'default',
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
        className={clsx(
          // 'rounded-full',

          // 'px-10 py-2 font-emphasize text-base text-white shadow-md',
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

export default Button;
