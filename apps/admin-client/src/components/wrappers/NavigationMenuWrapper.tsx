import { PropsWithChildren } from "react";

export const NavigationMenuWrapper = ({ children }: PropsWithChildren) => {
  // const { isMobile } = useMobileCheck();

  return <div className="bg-white shadow-slate-400 col-span-1">{children}</div>;
};
