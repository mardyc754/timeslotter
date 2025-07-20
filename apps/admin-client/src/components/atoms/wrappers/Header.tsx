import { PropsWithChildren } from 'react';

export const Header = ({ children }: PropsWithChildren) => {
  return <header className="p-8">{children}</header>;
};
