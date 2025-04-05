import {
  Body,
  Container,
  ContainerProps,
  Head,
  Html,
  Tailwind,
} from "@react-email/components";

import { EmailSubtitle } from "./EmailSubtitle";
import { EmailTitle } from "./EmailTitle";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Company } from "../utils/types";

type EmailWrapperProps = {
  emailTitle: string;
  emailSubtitle: string;
  children?: ContainerProps["children"];
  companyData: Company;
  isPreview: boolean;
};

export const EmailWrapper = ({
  emailTitle,
  emailSubtitle,
  companyData,
  children,
  isPreview,
}: EmailWrapperProps) => {
  return (
    <Html>
      <Head />
      <Tailwind>
        <Body className="bg-white my-auto mx-auto font-sans px-2">
          <Container className="border border-solid border-[#eaeaea] rounded my-[40px] mx-auto px-12 py-8">
            <Header title={companyData.name} />
            <EmailTitle>{emailTitle}</EmailTitle>
            <EmailSubtitle>{emailSubtitle}</EmailSubtitle>
            {children}
            <Footer companyData={companyData} isPreview={isPreview} />
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};
