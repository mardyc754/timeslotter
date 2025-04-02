import { Suspense, use } from "react";

type EmailPreviewProps = {
  emailURLPromise: Promise<string>;
} & React.HTMLProps<HTMLDivElement>;

const EmailPreviewContent = ({
  emailURLPromise,
  ...props
}: EmailPreviewProps) => {
  const emailURL = use(emailURLPromise);

  return (
    <div {...props} dangerouslySetInnerHTML={{ __html: emailURL ?? "" }}></div>
  );
};

export const EmailPreview = ({
  emailURLPromise,
  ...props
}: EmailPreviewProps) => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <EmailPreviewContent emailURLPromise={emailURLPromise} {...props} />
    </Suspense>
  );
};

export default EmailPreview;
