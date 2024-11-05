import { NavigationMenuWrapper } from "@/components/wrappers/NavigationMenuWrapper";
import { Header } from "../wrappers/Header";
import { Nav } from "../wrappers/Nav";
import { NavigationList } from "../navigation-menu/NavigationList";

export const NavigationMenu = () => {
  return (
    <NavigationMenuWrapper>
      <Header>Timeslotter Admin</Header>
      <Nav>
        <NavigationList />
      </Nav>
    </NavigationMenuWrapper>
  );
};
