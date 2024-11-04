import { cn } from "@timeslotter/ui/lib/utils";
import {
  AnchorHTMLAttributes,
  LiHTMLAttributes,
  HTMLAttributes,
  PropsWithChildren,
} from "react";

const NavigationWrapper = ({
  children,
  ...props
}: PropsWithChildren<HTMLAttributes<HTMLUListElement>>) => {
  return (
    <ul {...props} className="flex flex-col border-t-2">
      {children}
    </ul>
  );
};

const NavigationItem = ({
  children,
  ...props
}: PropsWithChildren<LiHTMLAttributes<HTMLLIElement>>) => {
  return (
    <li {...props} className="border-b-2 block px-4 py-2 flex">
      {children}
    </li>
  );
};

const NavigationLink = ({
  children,
  ...props
}: PropsWithChildren<AnchorHTMLAttributes<HTMLAnchorElement>>) => {
  return (
    <a {...props} className="flex-1">
      {children}
    </a>
  );
};

export { NavigationWrapper, NavigationItem, NavigationLink };
