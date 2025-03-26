import {
  Button,
  Heading,
  Hr,
  Link,
  Row,
  Section,
} from "@react-email/components";
import { URLPath } from "../utils/url";

export const CreateAccountSection = () => {
  return (
    <Section className="pt-8">
      <Hr className="border-t-2 border-gray-300" />
      <Heading as="h3">Don't have an account?</Heading>
      <Row className="py-2">
        Create an account to manage all of your reservations.
      </Row>
      <Button
        className="bg-black text-white p-3 rounded"
        href={URLPath.signUp()}
      >
        Sign up
      </Button>
    </Section>
  );
};
