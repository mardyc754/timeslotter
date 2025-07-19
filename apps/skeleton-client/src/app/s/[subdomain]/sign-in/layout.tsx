import { RegularLink } from '@/components/atoms/links/RegularLink';
import { FormPageTemplate } from '@/components/template/FormPageTemplate';

import type { PagePropsWithSubdomain } from '@/types/general';

const SignInLayout = async ({
  params,
  children
}: {
  params: PagePropsWithSubdomain['params'];
  children: React.ReactNode;
}) => {
  const { subdomain } = await params;

  return (
    <FormPageTemplate
      headingTitle="Sign in"
      descriptionComponent={
        <div className="py-8">
          <p>
            {`Don't have an account? `}
            <RegularLink href={`/s/${subdomain}/sign-up`}>
              Sign up here
            </RegularLink>
          </p>
        </div>
      }
    >
      {children}
    </FormPageTemplate>
  );
};

export default SignInLayout;
