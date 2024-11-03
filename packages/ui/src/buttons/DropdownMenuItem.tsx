import type { ButtonHTMLAttributes } from "react";
import { MenuItem } from "@headlessui/react";
import { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface DropdownButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  position?: "top" | "middle" | "bottom";
  children?: React.ReactNode;
  icon?: LucideIcon;
  href?: string;
}

const DropdownMenuItem = ({
  position,
  children,
  icon: Icon,
  href,
  ...props
}: DropdownButtonProps) => {
  return (
    <MenuItem>
      <button
        className={cn(
          "ui-active:text-cyan-500",
          "text-gray-900",
          "group flex w-full items-center space-x-2 rounded-b-md px-2 py-2 font-link text-sm",
          position === "top" && "rounded-t-md",
          position === "bottom" && "rounded-b-md"
        )}
        {...props}
      >
        {Icon && <Icon />}
        {children}
      </button>
    </MenuItem>
  );
};

export default DropdownMenuItem;
