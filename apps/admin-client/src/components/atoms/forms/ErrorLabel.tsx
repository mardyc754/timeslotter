type ErrorLabelProps = {
  children: React.ReactNode;
};

export const ErrorLabel = ({ children }: ErrorLabelProps) => {
  return <p className="text-destructive mt-1 text-xs">{children}</p>;
};
