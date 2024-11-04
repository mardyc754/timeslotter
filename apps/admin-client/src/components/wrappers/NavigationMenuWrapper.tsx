import { PropsWithChildren } from "react";

export const NavigationMenuWrapper = ({ children }: PropsWithChildren) => {
  // const { isMobile } = useMobileCheck();

  return <div className="bg-primary col-span-1">{children}</div>;
};
