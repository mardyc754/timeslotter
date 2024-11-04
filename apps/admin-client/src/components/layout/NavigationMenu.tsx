import { cn } from "@timeslotter/ui/lib/utils";

import { ThemeToggleButton } from "@timeslotter/ui/buttons/ThemeToggleButton";
import { NavigationMenuWrapper } from "@/components/wrappers/NavigationMenuWrapper";
import { Header } from "../wrappers/Header";
import { Nav } from "../wrappers/Nav";
import { NavigationLinks } from "../navigation-menu/NavigationLinks";

export const NavigationMenu = () => {
  return (
    <NavigationMenuWrapper>
      <Header>Timeslotter Admin</Header>
      <Nav>
        <NavigationLinks />
      </Nav>
    </NavigationMenuWrapper>
  );
};
