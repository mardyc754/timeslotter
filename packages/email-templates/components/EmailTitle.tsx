import { Heading } from "@react-email/components";

type EmailTitleProps = {
  children?: string;
};

export const EmailTitle = ({ children }: EmailTitleProps) => {
  return <Heading as="h1">{children}</Heading>;
};
