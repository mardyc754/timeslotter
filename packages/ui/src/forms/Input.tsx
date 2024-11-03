import { cn } from "@/lib/utils";
import { type InputHTMLAttributes, forwardRef } from "react";

const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement>
>(({ className = "", ...props }, ref) => {
  return (
    // <ShadcnInput
    <input
      {...props}
      className={cn("rounded-lg outline-none", className)}
      ref={ref}
    />
  );
});

Input.displayName = "Input";

export default Input;
