import { RegularLink } from '@/components/atoms/links/RegularLink';
import { FormPageTemplate } from '@/components/template/FormPageTemplate';

const SignInLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <FormPageTemplate
      headingTitle="Sign in"
      descriptionComponent={
        <div className="py-8">
          <p>
            {`Don't have an account? `}
            <RegularLink href="/sign-up">Sign up here</RegularLink>
          </p>
        </div>
      }
    >
      {children}
    </FormPageTemplate>
  );
};

export default SignInLayout;
