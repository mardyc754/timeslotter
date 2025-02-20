import clsx from 'clsx';
import { type ButtonHTMLAttributes } from 'react';

import { Button as ShadcnButton } from '@/components/ui/button';

import { OptionalLink } from '../links';

export type ButtonProps = {
  color?: 'default' | 'danger';
  href?: string;
  ref?: React.Ref<HTMLButtonElement>;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({
  color = 'default',
  children,
  onClick,
  className,
  href,
  ref,
  ...props
}: ButtonProps) => {
  const colorMap = new Map([
    ['default', 'bg-cyan-500'],
    ['danger', 'bg-red-400']
  ]);

  return (
    <OptionalLink href={href} passHref>
      <ShadcnButton
        ref={ref}
        className={clsx(
          // 'rounded-full',
          colorMap.get(color),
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
