import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, forwardRef } from "react";

import { Button as ShadcnButton } from "@/shadcn/ui/button";

import { OptionalLink } from "../links/OptionalLink";

export type ButtonProps = {
  color?: "default" | "danger";
  href?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      color = "default",
      children,
      onClick,
      className,
      href,
      ...props
    }: ButtonProps,
    ref
  ) => {
    const colorMap = new Map([
      ["default", "bg-cyan-500"],
      ["danger", "bg-red-400"],
    ]);

    return (
      <OptionalLink href={href} passHref>
        <ShadcnButton
          ref={ref}
          className={cn(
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
  }
);

Button.displayName = "Button";

export default Button;
