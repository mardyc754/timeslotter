import { ThemeToggleButton } from '@/components/atoms/buttons/ThemeToggleButton';
import { NavigationMenuWrapper } from '@/components/atoms/wrappers/NavigationMenuWrapper';

import { Header } from '../../atoms/wrappers/Header';
import { Nav } from '../../atoms/wrappers/Nav';
import { NavigationList } from '../navigation-menu/NavigationList';

export const NavigationMenu = () => {
  return (
    <NavigationMenuWrapper>
      <Header>Timeslotter Admin</Header>
      <ThemeToggleButton />
      <Nav>
        <NavigationList />
      </Nav>
    </NavigationMenuWrapper>
  );
};
