import { Heading } from "@react-email/components";

type HeaderProps = {
  title: string;
};

export const Header = ({ title }: HeaderProps) => {
  return <Heading as="h2">{title}</Heading>;
};
