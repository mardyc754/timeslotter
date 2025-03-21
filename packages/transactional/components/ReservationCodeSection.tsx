import { Heading, Section, Text, Button } from "@react-email/components";

export const ReservationCodeSection = () => {
  return (
    <Section className="pt-8">
      <Heading as="h3">The code of your reservation is</Heading>
      <Text className="text-center p-4 text-white bg-slate-500 text-3xl font-bold">
        123456
      </Text>
      <Section className="text-center">
        <Text>
          Use this code to check the status of the reservation by clicking the
          button below.
        </Text>
        <Button
          className="bg-black text-white p-3 rounded"
          href="/check-reservation"
        >
          Check reservation status
        </Button>
      </Section>
    </Section>
  );
};
