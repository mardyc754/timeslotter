import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Accordion as ShadcnAccordion
} from '@timeslotter/ui/components/ui/accordion';

type AccordionProps = {
  title: string;
  children?: React.ReactNode;
  onValueChange?: () => void;
};

export const Accordion = ({
  title,
  children,
  onValueChange
}: AccordionProps) => {
  return (
    <ShadcnAccordion
      type="single"
      collapsible
      onValueChange={(value) => {
        if (value) {
          onValueChange?.();
        }
      }}
    >
      <AccordionItem value={title}>
        <AccordionTrigger>{title}</AccordionTrigger>
        <AccordionContent>{children}</AccordionContent>
      </AccordionItem>
    </ShadcnAccordion>
  );
};
