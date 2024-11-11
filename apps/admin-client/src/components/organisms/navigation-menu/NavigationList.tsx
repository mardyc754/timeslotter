import {
  NavigationItem,
  NavigationLink,
  NavigationWrapper,
} from "./Navigation";

const items = [
  { name: "Home", href: "" },
  { name: "Services", href: "/services" },
  // { name: "Teams", href: "/teams" },
  // { name: "Users", href: "/users" },
  // { name: "Roles", href: "/roles" },
  // { name: "Permissions", href: "/permissions" },
  // { name: "Roles Permissions", href: "/roles/permissions" },
];

export const NavigationList = () => {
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
