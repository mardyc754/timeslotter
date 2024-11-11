import {
  NavigationItem,
  NavigationLink,
  NavigationWrapper,
} from "./Navigation";

const items = [
  { name: "Home", href: "/admin" },
  { name: "Teams", href: "/admin/teams" },
  { name: "Users", href: "/admin/users" },
  { name: "Roles", href: "/admin/roles" },
  { name: "Permissions", href: "/admin/permissions" },
  { name: "Roles Permissions", href: "/admin/roles/permissions" },
];

export const NavigationLinks = () => {
  return (
    <NavigationWrapper>
      {items.map((item) => (
        <NavigationItem key={item.name}>
          <NavigationLink href={item.href}>{item.name}</NavigationLink>
        </NavigationItem>
      ))}
    </NavigationWrapper>
  );
};
