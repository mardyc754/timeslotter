import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle
} from '@timeslotter/ui/components/ui/navigation-menu';
import Link from 'next/link';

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
          <NavigationMenuItem>
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle()}
            >
              <Link href="/sign-in">Sign In</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle()}
            >
              <Link href="/sign-up">Sign Up</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <ThemeToggleButton />
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}
