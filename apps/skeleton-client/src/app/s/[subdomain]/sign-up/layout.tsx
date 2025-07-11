import { RegularLink } from '@/components/atoms/links/RegularLink';
import { FormPageTemplate } from '@/components/template/FormPageTemplate';

const SignUpLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <FormPageTemplate
      headingTitle="Sign up"
      descriptionComponent={
        <div className="py-8">
          <p>
            {`Already have an account? `}
            <RegularLink href="/sign-in">Sign in here</RegularLink>
          </p>
        </div>
      }
    >
      {children}
    </FormPageTemplate>
  );
};

export default SignUpLayout;
