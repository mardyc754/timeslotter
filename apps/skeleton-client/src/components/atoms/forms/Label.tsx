import { Label as ShadcnLabel } from '@timeslotter/ui/components/ui/label';

type LabelProps = {
  htmlFor: string;
  children: string;
};

export const Label = ({ htmlFor, children }: LabelProps) => {
  return (
    <ShadcnLabel htmlFor={htmlFor} className="py-1">
      {children}
    </ShadcnLabel>
  );
};
