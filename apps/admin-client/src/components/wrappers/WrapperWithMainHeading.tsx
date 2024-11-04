import { PropsWithChildren } from "react";
import { Heading1 } from "../typography/Heading1";

interface WrapperWithHeadingProps {
  title: string;
}

export const WrapperWithHeading = ({
  title,
  children,
}: PropsWithChildren<WrapperWithHeadingProps>) => {
  return (
    <>
      <Heading1>{title}</Heading1>
      {children}
    </>
  );
};
