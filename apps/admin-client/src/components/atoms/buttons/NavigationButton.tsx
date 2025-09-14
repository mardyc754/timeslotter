import {
  NavigationMenuItem,
  NavigationMenuLink,
  navigationMenuTriggerStyle
} from '@timeslotter/ui/components/ui/navigation-menu';
import Link from 'next/link';

export type NavigationButtonProps = {
  href: string;
  name: string;
};

export const NavigationButton = ({ href, name }: NavigationButtonProps) => {
  return (
    <NavigationMenuItem>
      <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
        <Link href={href}>{name}</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
};
