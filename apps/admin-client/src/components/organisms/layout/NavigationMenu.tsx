import { NavigationMenuWrapper } from '@/components/atoms/wrappers/NavigationMenuWrapper';

import { Header } from '../../atoms/wrappers/Header';
import { Nav } from '../../atoms/wrappers/Nav';
import { NavigationList } from '../navigation-menu/NavigationList';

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
