import { RegularLink } from '@/components/atoms/links/RegularLink';
import { FormPageTemplate } from '@/components/template/FormPageTemplate';

import type { PagePropsWithSubdomain } from '@/types/general';

const SignUpLayout = async ({
  params,
  children
}: {
  params: PagePropsWithSubdomain['params'];
  children: React.ReactNode;
}) => {
  const { subdomain } = await params;

  return (
    <FormPageTemplate
      headingTitle="Sign up"
      descriptionComponent={
        <div className="py-8">
          <p>
            {`Already have an account? `}
            <RegularLink href={`/s/${subdomain}/sign-in`}>
              Sign in here
            </RegularLink>
          </p>
        </div>
      }
    >
      {children}
    </FormPageTemplate>
  );
};

export default SignUpLayout;
