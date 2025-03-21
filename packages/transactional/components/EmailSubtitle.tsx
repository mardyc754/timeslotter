import { Section } from "@react-email/components";

type EmailSubtitleProps = {
  children?: string;
};

export const EmailSubtitle = ({ children }: EmailSubtitleProps) => {
  return <Section>{children}</Section>;
};
