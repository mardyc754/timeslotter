import { cn } from "@timeslotter/ui/lib/utils";

import { PropsWithChildren } from "react";

export const Header = ({ children }: PropsWithChildren) => {
  return <header>{children}</header>;
};
