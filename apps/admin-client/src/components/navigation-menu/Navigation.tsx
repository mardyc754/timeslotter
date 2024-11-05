import { ChevronRight } from "lucide-react";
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
    <li
      {...props}
      className="border-b-2 rounded-b-lg block p-4 flex font-emphasize"
    >
      {children}
    </li>
  );
};

const NavigationLink = ({
  children,
  ...props
}: PropsWithChildren<AnchorHTMLAttributes<HTMLAnchorElement>>) => {
  return (
    <a {...props} className="flex-1 flex items-center">
      <span>{children}</span>
      <span className="ml-auto text-sm text-muted-foreground">
        {" "}
        <ChevronRight />
      </span>
    </a>
  );
};

export { NavigationWrapper, NavigationItem, NavigationLink };
