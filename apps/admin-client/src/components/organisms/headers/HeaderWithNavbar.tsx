import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList
} from '@timeslotter/ui/components/ui/navigation-menu';
import Link from 'next/link';

import { NavigationButton } from '@/components/atoms/buttons/NavigationButton';
import { ThemeToggleButton } from '@/components/atoms/buttons/ThemeToggleButton';

export function HeaderWithNavbar() {
  return (
    <div className="border-border/50 bg-background/50 flex w-full items-center justify-between border-b px-4 py-8 md:px-16">
      <header>
        <Link href="/">
          <h1 className="text-4xl font-bold">Timeslotter</h1>
        </Link>
      </header>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationButton href="/sign-in" name="Sign In" />
          <NavigationButton href="/sign-up" name="Sign Up" />
          <NavigationMenuItem>
            <ThemeToggleButton />
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}
