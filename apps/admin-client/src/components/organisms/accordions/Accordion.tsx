import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Accordion as ShadcnAccordion
} from '@/components/ui/accordion';

type AccordionProps = {
  title: string;
  children?: React.ReactNode;
};

export const Accordion = ({ title, children }: AccordionProps) => {
  return (
    <ShadcnAccordion type="single" collapsible>
      <AccordionItem value={title}>
        <AccordionTrigger>{title}</AccordionTrigger>
        <AccordionContent>{children}</AccordionContent>
      </AccordionItem>
    </ShadcnAccordion>
  );
};
