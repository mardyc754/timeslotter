type ErrorLabelProps = {
  children: React.ReactNode;
};

export const ErrorLabel = ({ children }: ErrorLabelProps) => {
  return <p className="mt-1 text-xs text-red-500">{children}</p>;
};
