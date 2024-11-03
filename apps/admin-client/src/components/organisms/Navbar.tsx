import { cn } from "@timeslotter/ui/lib/utils";

import { ThemeToggleButton } from "@timeslotter/ui/buttons/ThemeToggleButton";

export const Navbar = () => {
  // const { isMobile } = useMobileCheck();

  return (
    <header className="flex items-center justify-end bg-secondary px-16 py-4 shadow-md">
      <div></div>

      {/* <nav className={cn(!isMobile && 'flex w-3/4 items-end lg:w-1/2')}> */}
      <nav className={cn("flex w-3/4 items-end lg:w-1/2")}>
        <ThemeToggleButton />
      </nav>
    </header>
  );
};

export default Navbar;
